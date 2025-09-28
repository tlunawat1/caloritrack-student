import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { House, Plus, TrendUp, User, List, X, NoteBlank } from '@phosphor-icons/react';

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function Navigation({ activeView, onViewChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', shortLabel: 'Home', icon: House },
    { id: 'log-food', label: 'Log Food', shortLabel: 'Log', icon: Plus },
    { id: 'manage-logs', label: 'Manage Logs', shortLabel: 'Manage', icon: NoteBlank },
    { id: 'analytics', label: 'Analytics', shortLabel: 'Stats', icon: TrendUp },
    { id: 'profile', label: 'Profile', shortLabel: 'Profile', icon: User },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CT</span>
            </div>
            <span className="text-xl font-bold text-foreground">CaloriTrack</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeView === id ? 'default' : 'ghost'}
                onClick={() => onViewChange(id)}
                className="flex items-center space-x-2"
              >
                <Icon size={18} />
                <span>{label}</span>
              </Button>
            ))}
          </div>

          {/* Tablet Navigation - Compact */}
          <div className="hidden md:flex lg:hidden space-x-1">
            {navItems.map(({ id, shortLabel, icon: Icon }) => (
              <Button
                key={id}
                variant={activeView === id ? 'default' : 'ghost'}
                onClick={() => onViewChange(id)}
                className="flex items-center space-x-1"
                size="sm"
              >
                <Icon size={16} />
                <span className="text-sm">{shortLabel}</span>
              </Button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <Card className="md:hidden mb-4">
            <CardContent className="p-4">
              <div className="flex flex-col space-y-2">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <Button
                    key={id}
                    variant={activeView === id ? 'default' : 'ghost'}
                    onClick={() => {
                      onViewChange(id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 justify-start w-full"
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </nav>
  );
}