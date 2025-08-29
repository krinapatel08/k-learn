import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  Target, 
  Trash2, 
  Eye,
  CheckCircle2,
  Play,
  TrendingUp,
  Sparkles,
  FolderOpen,
  AlertCircle,
  Loader2,
  RefreshCw,
  Plus,
  Search,
  Filter,
  Trash
} from 'lucide-react';
import { LearningPath } from '../../services/geminiService';
import { Input } from '../ui/input';

interface SavedPathsListProps {
  savedPaths: LearningPath[];
  onLoad: (path: LearningPath) => void;
  onDelete: (pathId: string) => void;
  loading: boolean;
}

export const SavedPathsList: React.FC<SavedPathsListProps> = ({
  savedPaths,
  onLoad,
  onDelete,
  loading,
}) => {
  const [filteredPaths, setFilteredPaths] = useState<LearningPath[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'progress' | 'name'>('date');

  // Filter and sort paths
  useEffect(() => {
    let filtered = savedPaths.filter(path => 
      path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      path.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort paths
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'progress':
          const progressA = a.learning_modules.filter(m => m.completed).length / a.learning_modules.length;
          const progressB = b.learning_modules.filter(m => m.completed).length / b.learning_modules.length;
          return progressB - progressA;
        case 'name':
          return a.title.localeCompare(b.title);
        case 'date':
        default:
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
      }
    });

    setFilteredPaths(filtered);
  }, [savedPaths, searchTerm, sortBy]);

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getProgressVariant = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return 'Recently';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all learning paths? This action cannot be undone.')) {
      savedPaths.forEach(path => {
        if (path.id) {
          onDelete(path.id);
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Loading Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
            <Loader2 className="h-6 w-6 text-white animate-spin" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Your Learning Paths</h2>
            <p className="text-muted-foreground">Loading your saved learning paths...</p>
          </div>
        </div>
        
        {/* Loading Skeletons */}
        <div className="grid gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-blue-100 bg-white/50 backdrop-blur-sm shadow-soft">
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-6 bg-blue-100 rounded mb-4"></div>
                  <div className="h-4 bg-blue-100 rounded mb-2 w-3/4"></div>
                  <div className="h-4 bg-blue-100 rounded mb-4 w-1/2"></div>
                  <div className="flex gap-2 mb-4">
                    <div className="h-6 bg-blue-100 rounded w-20"></div>
                    <div className="h-6 bg-blue-100 rounded w-24"></div>
                  </div>
                  <div className="h-3 bg-blue-100 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (savedPaths.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-100 to-orange-100 rounded-3xl flex items-center justify-center mb-6 shadow-soft">
          <FolderOpen className="h-12 w-12 text-education-blue" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-3">No Learning Paths Yet</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Generate your first learning path to start your personalized learning journey! 
          Our AI will create a custom roadmap just for you.
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 text-education-orange" />
          <span>Switch to "Generate Path" to get started</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Your Learning Paths</h2>
            <p className="text-muted-foreground">
              Manage and continue your saved learning journeys
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-blue-200 bg-white/50">
            {savedPaths.length} path{savedPaths.length !== 1 ? 's' : ''}
          </Badge>
          {savedPaths.length > 1 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearAll}
              className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-smooth"
            >
              <Trash className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search learning paths..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-blue-200 focus:border-blue-400"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortBy('date')}
            className={`${sortBy === 'date' ? 'bg-blue-50 border-blue-300' : 'border-blue-200'}`}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Date
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortBy('progress')}
            className={`${sortBy === 'progress' ? 'bg-blue-50 border-blue-300' : 'border-blue-200'}`}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Progress
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortBy('name')}
            className={`${sortBy === 'name' ? 'bg-blue-50 border-blue-300' : 'border-blue-200'}`}
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Name
          </Button>
        </div>
      </div>

      {/* Results Count */}
      {searchTerm && (
        <div className="text-sm text-muted-foreground">
          Found {filteredPaths.length} path{filteredPaths.length !== 1 ? 's' : ''} matching "{searchTerm}"
        </div>
      )}

      {/* Learning Paths */}
      <div className="space-y-6">
        {filteredPaths.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No paths found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms</p>
          </div>
        ) : (
          filteredPaths.map((path) => {
            const totalModules = path.learning_modules.length;
            const completedModules = path.learning_modules.filter(m => m.completed).length;
            const progressPercentage = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
            const totalWeeks = path.learning_modules.reduce((sum, module) => sum + module.estimated_time_weeks, 0);

            return (
              <Card 
                key={path.id} 
                className="border-blue-100 bg-white/60 backdrop-blur-sm shadow-soft hover:shadow-card transition-smooth group"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl font-bold text-foreground">
                            {path.title}
                          </CardTitle>
                          <CardDescription className="text-muted-foreground mt-1">
                            {path.description}
                          </CardDescription>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Target className="h-4 w-4 text-education-blue" />
                          <span>{totalModules} modules</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 text-education-orange" />
                          <span>~{totalWeeks} weeks</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4 text-education-green" />
                          <span>{formatDate(path.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-education-green" />
                        <span className="text-sm font-medium text-foreground">Progress</span>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`${getProgressColor(progressPercentage)} border-current`}
                      >
                        {Math.round(progressPercentage)}% Complete
                      </Badge>
                    </div>
                    <Progress 
                      value={progressPercentage} 
                      className="h-3 bg-blue-100"
                      style={{
                        '--progress-color': getProgressVariant(progressPercentage)
                      } as React.CSSProperties}
                    />
                    <p className="text-sm text-muted-foreground">
                      {completedModules} of {totalModules} modules completed
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      onClick={() => onLoad(path)}
                      className="flex-1 bg-gradient-primary hover:shadow-soft transition-smooth"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      {progressPercentage > 0 ? 'Continue Learning' : 'View Path'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => onDelete(path.id!)}
                      className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-smooth"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};