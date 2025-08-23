import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  BookOpen, 
  Clock, 
  Trash2, 
  Eye, 
  Calendar,
  Target,
  Trophy,
  FolderOpen
} from 'lucide-react';
import { LearningPath } from '../../services/geminiService';

interface SavedPathsListProps {
  savedPaths: LearningPath[];
  onLoad: (path: LearningPath) => void;
  onDelete: (pathId: string) => void;
  loading?: boolean;
}

export const SavedPathsList: React.FC<SavedPathsListProps> = ({
  savedPaths,
  onLoad,
  onDelete,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-3 bg-muted rounded"></div>
                <div className="h-3 bg-muted rounded w-4/5"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (savedPaths.length === 0) {
    return (
      <Card className="text-center py-12 gradient-card">
        <CardContent>
          <div className="mx-auto w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
            <FolderOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Saved Learning Paths</h3>
          <p className="text-muted-foreground mb-4">
            Generate your first learning path to get started on your journey!
          </p>
        </CardContent>
      </Card>
    );
  }

  const calculateProgress = (path: LearningPath) => {
    const totalModules = path.learning_modules.length;
    const completedModules = path.learning_modules.filter(m => m.completed).length;
    return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return 'Unknown date';
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(new Date(date));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Your Learning Paths</h2>
        <Badge variant="secondary">{savedPaths.length}</Badge>
      </div>

      {savedPaths.map((path) => {
        const progress = calculateProgress(path);
        const totalWeeks = path.learning_modules.reduce((sum, module) => sum + module.estimated_time_weeks, 0);
        const completedModules = path.learning_modules.filter(m => m.completed).length;

        return (
          <Card key={path.id} className="shadow-card hover:shadow-elegant transition-smooth">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    {path.title}
                  </CardTitle>
                  <CardDescription className="mt-1 line-clamp-2">
                    {path.description}
                  </CardDescription>
                  
                  <div className="flex flex-wrap gap-3 mt-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Target className="h-3 w-3" />
                      {path.learning_modules.length} modules
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      ~{totalWeeks} weeks
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {formatDate(path.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              {progress > 0 && (
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{completedModules}/{path.learning_modules.length} completed</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  onClick={() => onLoad(path)}
                  variant="default"
                  size="sm"
                  className="flex-1"
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Path
                </Button>
                
                <Button
                  onClick={() => path.id && onDelete(path.id)}
                  variant="outline"
                  size="sm"
                  className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};