import React from 'react';
import { Button } from '../ui/button';
import { useAuth } from '../../context/AuthContext';
import { 
  BookOpen, 
  Sparkles, 
  FolderOpen, 
  Brain, 
  LogOut, 
  User,
  GraduationCap
} from 'lucide-react';

export type DashboardSection = 'generate' | 'saved' | 'quiz';

interface DashboardSidebarProps {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const { logout, currentUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const menuItems = [
    {
      id: 'generate' as DashboardSection,
      label: 'Generate Path',
      icon: Sparkles,
      description: 'Create new learning paths',
    },
    {
      id: 'saved' as DashboardSection,
      label: 'Progress & Saved Paths',
      icon: FolderOpen,  
      description: 'View your learning paths',
    },
    {
      id: 'quiz' as DashboardSection,
      label: 'Quiz & Tutor',
      icon: Brain,
      description: 'Coming soon',
    },
  ];

  return (
    <div className="w-64 bg-card border-r h-full flex flex-col shadow-card">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              K-Learn
            </h1>
            <p className="text-xs text-muted-foreground">AI Learning Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <Button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              variant={isActive ? 'default' : 'ghost'}
              className={`w-full justify-start text-left h-auto p-3 ${
                isActive 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <IconComponent className={`h-5 w-5 shrink-0 ${
                  isActive ? 'text-primary-foreground' : 'text-muted-foreground'
                }`} />
                <div className="flex-1 text-left">
                  <div className={`font-medium ${
                    isActive ? 'text-primary-foreground' : 'text-foreground'
                  }`}>
                    {item.label}
                  </div>
                  <div className={`text-xs ${
                    isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}>
                    {item.description}
                  </div>
                </div>
              </div>
            </Button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 mb-3 p-2">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {currentUser?.email || 'User'}
            </p>
            <p className="text-xs text-muted-foreground">Learner</p>
          </div>
        </div>
        
        <Button
          onClick={handleLogout}
          variant="outline"
          size="sm"
          className="w-full"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};