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
  GraduationCap,
  BarChart3,
  Target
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
      color: 'text-education-blue'
    },
    {
      id: 'saved' as DashboardSection,
      label: 'Progress & Saved Paths',
      icon: FolderOpen,  
      description: 'View your learning paths',
      color: 'text-education-green'
    },
    {
      id: 'quiz' as DashboardSection,
      label: 'Quiz & Tutor',
      icon: Brain,
      description: 'Test your knowledge',
      color: 'text-education-purple'
    },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-blue-50 to-white border-r border-blue-100 h-full flex flex-col shadow-soft">
      {/* Header */}
      <div className="p-6 border-b border-blue-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-soft">
            <GraduationCap className="h-7 w-7 text-white" />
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
              className={`w-full justify-start text-left h-auto p-4 rounded-xl transition-smooth ${
                isActive 
                  ? 'bg-gradient-primary text-white shadow-soft' 
                  : 'hover:bg-blue-50 hover:text-foreground border-0'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  isActive 
                    ? 'bg-white/20' 
                    : 'bg-blue-100'
                }`}>
                  <IconComponent className={`h-5 w-5 ${
                    isActive ? 'text-white' : item.color
                  }`} />
                </div>
                <div className="flex-1 text-left">
                  <div className={`font-medium ${
                    isActive ? 'text-white' : 'text-foreground'
                  }`}>
                    {item.label}
                  </div>
                  <div className={`text-xs ${
                    isActive ? 'text-white/80' : 'text-muted-foreground'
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
      <div className="p-4 border-t border-blue-100 bg-white/50">
        <div className="flex items-center gap-3 mb-3 p-3 bg-white rounded-xl shadow-soft">
          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-foreground">
              {currentUser?.email || 'User'}
            </p>
            <p className="text-xs text-muted-foreground">Active Learner</p>
          </div>
        </div>
        
        <Button
          onClick={handleLogout}
          variant="outline"
          size="sm"
          className="w-full border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-smooth"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};