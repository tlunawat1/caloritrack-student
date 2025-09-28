import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, MagnifyingGlass, Spinner, X } from '@phosphor-icons/react';
import { toast } from 'sonner';
import { searchFoods, FoodItem } from '@/data/foods';
import { MealType, MEAL_TYPES } from '@/types';
import { calculateCalories, generateId, getTodayString } from '@/lib/utils-calories';

interface FoodSearchProps {
  onFoodLog: (log: any) => void;
}

export function FoodSearch({ onFoodLog }: FoodSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<FoodItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState('');
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [isLogging, setIsLogging] = useState(false);
  
  // Image upload states
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<{
    foodName: string;
    calories: number;
    description: string;
    confidence: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // Reduced to 5MB limit to help with processing
        toast.error('Image size must be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      // Reset previous analysis
      setAiAnalysisResult(null);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview('');
    setAiAnalysisResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resizeImage = (file: File, maxWidth: number = 800, maxHeight: number = 800, quality: number = 0.8): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;
        
        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        
        // Draw and compress
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      // Resize image to reduce token usage
      const resizedImageDataUrl = await resizeImage(selectedImage, 512, 512, 0.7);
      const base64Image = resizedImageDataUrl.split(',')[1];
      
      if (!base64Image) {
        throw new Error('Failed to process image');
      }

      // Build prompt using spark.llmPrompt template - properly handle at runtime
      const createPrompt = () => {
        // At runtime, window.spark.llmPrompt should work correctly as a tagged template
        try {
          // @ts-ignore - TypeScript has issues with TemplateStringsArray but this works at runtime
          return window.spark.llmPrompt`Analyze this food image and return ONLY valid JSON:

{
  "foodName": "specific food name",
  "calories": estimated_calories_number,
  "description": "brief food description",
  "confidence": confidence_1_to_10,
  "portionSize": "portion estimate",
  "unit": "suggested unit"
}

Image data: ${base64Image}`;
        } catch {
          // Fallback if spark.llmPrompt has issues
          return `Analyze this food image and return ONLY valid JSON:

{
  "foodName": "specific food name",
  "calories": estimated_calories_number,
  "description": "brief food description",
  "confidence": confidence_1_to_10,
  "portionSize": "portion estimate",
  "unit": "suggested unit"
}

Image data: ${base64Image}`;
        }
      };
      
      const prompt = createPrompt();

      // Use gpt-4o-mini which has higher token limits and is more cost-effective
      const response = await window.spark.llm(prompt, 'gpt-4o-mini', true);
      
      if (!response || response.trim() === '') {
        throw new Error('No response from AI analysis');
      }

      let analysis;
      try {
        analysis = JSON.parse(response);
      } catch (parseError) {
        console.error('Failed to parse AI response:', response);
        throw new Error('Invalid response format from AI analysis');
      }
      
      // Validate response structure with better checks
      if (!analysis || typeof analysis !== 'object') {
        throw new Error('Invalid AI response structure');
      }
      
      if (!analysis.foodName || typeof analysis.foodName !== 'string' || analysis.foodName.trim() === '') {
        throw new Error('AI could not identify the food in the image');
      }
      
      if (typeof analysis.calories !== 'number' || analysis.calories <= 0) {
        throw new Error('AI could not determine valid calorie information');
      }
      
      setAiAnalysisResult({
        foodName: analysis.foodName,
        calories: Math.round(analysis.calories),
        description: analysis.description || '',
        confidence: Math.min(Math.max(analysis.confidence || 5, 1), 10)
      });

      // Auto-fill the form with AI results
      setSearchQuery(analysis.foodName);
      const extractedAmount = analysis.portionSize?.match(/\d+/)?.[0] || '1'; // Extract only whole numbers
      setAmount(extractedAmount);
      setUnit(analysis.unit || 'serving');
      
      toast.success('Food analyzed successfully!');
    } catch (error) {
      console.error('Error analyzing image:', error);
      let errorMessage = 'Unknown error occurred';
      
      if (error instanceof Error) {
        errorMessage = error.message;
        
        // Handle specific API errors
        if (errorMessage.includes('413') || errorMessage.includes('tokens_limit_reached')) {
          errorMessage = 'Image too complex to analyze. Try a simpler, clearer photo of the food.';
        } else if (errorMessage.includes('400') || errorMessage.includes('invalid')) {
          errorMessage = 'Image format not supported. Please use JPG or PNG.';
        }
      }
      
      toast.error(`Failed to analyze image: ${errorMessage}. Please try again.`);
      setAiAnalysisResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLogFromImage = async () => {
    if (!aiAnalysisResult || !selectedImage || !mealType) {
      toast.error('Missing required information for logging');
      return;
    }

    setIsLogging(true);
    try {
      const parsedAmount = parseInt(amount) || 1;
      const calculatedCalories = Math.round(aiAnalysisResult.calories * parsedAmount);

      const foodLog = {
        id: generateId(),
        foodId: `ai-${Date.now()}`, // Generate unique ID for AI-analyzed food
        foodName: aiAnalysisResult.foodName,
        calories: calculatedCalories,
        amount: parsedAmount,
        unit: unit || 'serving',
        mealType,
        timestamp: new Date().toISOString(),
        date: getTodayString(),
        isAiGenerated: true,
        confidence: aiAnalysisResult.confidence,
      };

      onFoodLog(foodLog);

      // Reset form
      removeImage();
      setSearchQuery('');
      setAmount('1');
      setUnit('');
      setAiAnalysisResult(null);
      
      toast.success(`Logged ${aiAnalysisResult.foodName} (${calculatedCalories} cal)`);
    } catch (error) {
      console.error('Error logging AI food:', error);
      toast.error('Failed to log food. Please try again.');
    } finally {
      setIsLogging(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 1) {
      const results = searchFoods(query, 8);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const selectFood = (food: FoodItem) => {
    setSelectedFood(food);
    setSearchResults([]);
    setSearchQuery(food.name);
    if (food.common_serving) {
      setAmount(Math.round(food.common_serving.amount).toString());
      setUnit(food.common_serving.unit);
    } else {
      setAmount('100');
      setUnit('grams');
    }
  };

  const handleLogFood = async () => {
    if (!selectedFood || !amount || !unit || !mealType) return;

    setIsLogging(true);

    try {
      const calories = selectedFood.common_serving && unit === selectedFood.common_serving.unit
        ? Math.round(selectedFood.common_serving.calories * parseInt(amount))
        : calculateCalories(selectedFood.calories_per_100g, parseInt(amount), unit);

      const foodLog = {
        id: generateId(),
        foodId: selectedFood.id,
        foodName: selectedFood.name,
        calories,
        amount: parseInt(amount),
        unit,
        mealType,
        timestamp: new Date().toISOString(),
        date: getTodayString(),
      };

      onFoodLog(foodLog);

      // Reset form
      setSelectedFood(null);
      setSearchQuery('');
      setAmount('1');
      setUnit('');
      setSearchResults([]);
    } catch (error) {
      console.error('Error logging food:', error);
    } finally {
      setIsLogging(false);
    }
  };

  const getEstimatedCalories = () => {
    if (!selectedFood || !amount || !unit) return 0;

    if (selectedFood.common_serving && unit === selectedFood.common_serving.unit) {
      return Math.round(selectedFood.common_serving.calories * parseInt(amount));
    }
    
    return calculateCalories(selectedFood.calories_per_100g, parseInt(amount), unit);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MagnifyingGlass className="h-5 w-5" />
          Log Food
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="search" className="flex items-center gap-2">
              <MagnifyingGlass className="h-4 w-4" />
              Search Food
            </TabsTrigger>
            <TabsTrigger value="photo" className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Photo Analysis
            </TabsTrigger>
          </TabsList>

          {/* Search Tab */}
          <TabsContent value="search" className="space-y-4 mt-4">
            {/* Food Search */}
            <div className="space-y-2">
              <Label htmlFor="food-search">Search for food</Label>
              <div className="relative">
                <Input
                  id="food-search"
                  placeholder="Type food name (e.g., apple, chicken breast)..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
                
                {searchResults.length > 0 && (
                  <Card className="absolute top-full left-0 right-0 z-10 mt-1">
                    <CardContent className="p-2">
                      <div className="max-h-48 overflow-y-auto">
                        {searchResults.map((food) => (
                          <Button
                            key={food.id}
                            variant="ghost"
                            className="w-full justify-start p-2 h-auto"
                            onClick={() => selectFood(food)}
                          >
                            <div className="text-left">
                              <div className="font-medium">{food.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {food.calories_per_100g} cal/100g
                                {food.common_serving && (
                                  <span> • {food.common_serving.calories} cal per {food.common_serving.unit}</span>
                                )}
                              </div>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {selectedFood && (
              <>
                {/* Amount & Unit */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Only allow whole numbers
                        if (value === '' || /^\d+$/.test(value)) {
                          setAmount(value);
                        }
                      }}
                      placeholder="1"
                      min="1"
                      step="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="grams, cups, pieces..."
                    />
                  </div>
                </div>

                {/* Meal Type */}
                <div className="space-y-2">
                  <Label>Meal Type</Label>
                  <Select value={mealType} onValueChange={(value) => setMealType(value as MealType)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEAL_TYPES.map((meal) => (
                        <SelectItem key={meal} value={meal}>
                          {meal.charAt(0).toUpperCase() + meal.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Calorie Preview */}
                <div className="p-4 bg-secondary rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Estimated Calories:</span>
                    <span className="text-xl font-bold text-primary">
                      {getEstimatedCalories()} cal
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  onClick={handleLogFood} 
                  className="w-full" 
                  disabled={isLogging || !amount || !unit}
                >
                  {isLogging ? 'Logging...' : 'Log Food'}
                </Button>
              </>
            )}
          </TabsContent>

          {/* Photo Tab */}
          <TabsContent value="photo" className="space-y-4 mt-4">
            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Upload Food Photo</Label>
              <div className="text-xs text-muted-foreground mb-2 p-2 bg-secondary rounded">
                💡 <strong>Tips for better results:</strong> Use good lighting, center the food, avoid busy backgrounds, and make sure text/labels are visible if present.
              </div>
              <div 
                className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <div className="relative">
                    <img 
                      src={imagePreview} 
                      alt="Food preview" 
                      className="max-w-full max-h-48 mx-auto rounded-lg object-cover"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage();
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <Camera className="h-12 w-12 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload a photo of your food
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Supports JPG, PNG, WebP (max 5MB)
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {selectedImage && !aiAnalysisResult && (
              <Button 
                onClick={analyzeImage}
                className="w-full"
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Spinner className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4 mr-2" />
                    Analyze Food Image
                  </>
                )}
              </Button>
            )}

            {aiAnalysisResult && (
              <div className="space-y-4">
                {/* AI Analysis Results */}
                <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-accent-foreground">AI Analysis Results</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      aiAnalysisResult.confidence >= 7 
                        ? 'bg-green-500/20 text-green-700 border border-green-200' 
                        : aiAnalysisResult.confidence >= 5
                        ? 'bg-yellow-500/20 text-yellow-700 border border-yellow-200'
                        : 'bg-red-500/20 text-red-700 border border-red-200'
                    }`}>
                      {Math.round(aiAnalysisResult.confidence * 10)}% confidence
                    </span>
                  </div>
                  
                  {aiAnalysisResult.confidence < 5 && (
                    <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
                      ⚠️ Low confidence analysis. Please verify the food identification and calories before logging.
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Food:</span>
                      <span>{aiAnalysisResult.foodName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Estimated Calories:</span>
                      <span className="font-bold text-primary">{aiAnalysisResult.calories} cal</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {aiAnalysisResult.description}
                    </p>
                  </div>
                </div>

                {/* Editable Amount & Unit */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ai-amount">Amount</Label>
                    <Input
                      id="ai-amount"
                      type="number"
                      value={amount}
                      onChange={(e) => {
                        const value = e.target.value;
                        // Only allow whole numbers
                        if (value === '' || /^\d+$/.test(value)) {
                          setAmount(value);
                        }
                      }}
                      placeholder="1"
                      min="1"
                      step="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ai-unit">Unit</Label>
                    <Input
                      id="ai-unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="serving, pieces, grams..."
                    />
                  </div>
                </div>

                {/* Meal Type */}
                <div className="space-y-2">
                  <Label>Meal Type</Label>
                  <Select value={mealType} onValueChange={(value) => setMealType(value as MealType)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEAL_TYPES.map((meal) => (
                        <SelectItem key={meal} value={meal}>
                          {meal.charAt(0).toUpperCase() + meal.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Adjusted Calorie Preview */}
                {(amount !== '1' || unit !== 'serving') && (
                  <div className="p-4 bg-secondary rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Adjusted Calories:</span>
                      <span className="text-xl font-bold text-primary">
                        {Math.round(aiAnalysisResult.calories * parseInt(amount || '1'))} cal
                      </span>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <Button 
                  onClick={handleLogFromImage} 
                  className="w-full" 
                  disabled={isLogging || !mealType}
                >
                  {isLogging ? 'Logging...' : `Log ${aiAnalysisResult.foodName}`}
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}