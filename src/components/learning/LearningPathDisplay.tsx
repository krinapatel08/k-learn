import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Checkbox } from '../ui/checkbox';
import { 
  BookOpen, 
  Clock, 
  ExternalLink, 
  Save, 
  CheckCircle, 
  Trophy,
  Target,
  Calendar
} from 'lucide-react';
import { LearningPath, LearningModule } from '../../services/geminiService';

interface LearningPathDisplayProps {
  learningPath: LearningPath;
  onSave?: () => void;
  onToggleComplete?: (moduleIndex: number) => void;
  showSaveButton?: boolean;
  saving?: boolean;
}

export const LearningPathDisplay: React.FC<LearningPathDisplayProps> = ({
  learningPath,
  onSave,
  onToggleComplete,
  showSaveButton = true,
  saving = false,
}) => {
  const totalModules = learningPath.learning_modules.length;
  const completedModules = learningPath.learning_modules.filter(m => m.completed).length;
  const progressPercentage = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
  const totalWeeks = learningPath.learning_modules.reduce((sum, module) => sum + module.estimated_time_weeks, 0);

  const getResourceIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'course': return '🎓';
      case 'book': return '📚';
      case 'article': return '📄';
      case 'tutorial': return '🎥';
      case 'project': return '⚡';
      case 'practice': return '💪';
      default: return '🔗';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="gradient-card shadow-elegant">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">{learningPath.title}</CardTitle>
          <CardDescription className="text-lg">{learningPath.description}</CardDescription>
          
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Target className="h-4 w-4" />
              {totalModules} Modules
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              ~{totalWeeks} Weeks
            </div>
          </div>

          {progressPercentage > 0 && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{completedModules}/{totalModules} modules completed</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          )}

          {showSaveButton && onSave && (
            <Button
              onClick={onSave}
              variant="learning"
              size="lg"
              className="mt-4"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Learning Path
                </>
              )}
            </Button>
          )}
        </CardHeader>
      </Card>

      {/* Learning Modules */}
      <div className="space-y-4">
        {learningPath.learning_modules.map((module, index) => (
          <Card 
            key={index} 
            className={`shadow-card transition-smooth hover:shadow-elegant ${
              module.completed ? 'border-accent/50 bg-accent/5' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {onToggleComplete && (
                      <Checkbox
                        checked={module.completed || false}
                        onCheckedChange={() => onToggleComplete(index)}
                        className="mt-1"
                      />
                    )}
                    <div>
                      <CardTitle className={`text-xl flex items-center gap-2 ${
                        module.completed ? 'text-accent line-through' : ''
                      }`}>
                        {module.completed ? (
                          <CheckCircle className="h-5 w-5 text-accent" />
                        ) : (
                          <BookOpen className="h-5 w-5 text-primary" />
                        )}
                        {module.module_title}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {module.objective}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {module.estimated_time_weeks} week{module.estimated_time_weeks !== 1 ? 's' : ''}
                    </Badge>
                    <Badge variant="outline">
                      {module.topics.length} topic{module.topics.length !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Topics */}
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wider">
                  Topics to Learn
                </h4>
                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic, topicIndex) => (
                    <Badge key={topicIndex} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Resources */}
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                  Learning Resources
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {module.resources.map((resource, resourceIndex) => (
                    <a
                      key={resourceIndex}
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-smooth group"
                    >
                      <span className="text-lg">{getResourceIcon(resource.type)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm group-hover:text-primary transition-smooth">
                            {resource.name}
                          </span>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};