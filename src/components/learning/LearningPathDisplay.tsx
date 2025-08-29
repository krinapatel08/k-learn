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
  Calendar,
  Play,
  GraduationCap,
  Lightbulb,
  TrendingUp,
  Star,
  ArrowRight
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
      case 'video': return '🎬';
      case 'documentation': return '📖';
      default: return '🔗';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Card */}
      <Card className="border-blue-100 bg-white/80 backdrop-blur-sm shadow-elegant">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 shadow-glow">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground mb-3">{learningPath.title}</CardTitle>
          <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {learningPath.description}
          </CardDescription>
          
          <div className="flex justify-center gap-8 mt-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/60 px-4 py-2 rounded-lg border">
              <Target className="h-4 w-4 text-education-blue" />
              <span className="font-medium">{totalModules} Learning Modules</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/60 px-4 py-2 rounded-lg border">
              <Calendar className="h-4 w-4 text-education-orange" />
              <span className="font-medium">~{totalWeeks} Weeks Total</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/60 px-4 py-2 rounded-lg border">
              <TrendingUp className="h-4 w-4 text-education-green" />
              <span className="font-medium">{Math.round(progressPercentage)}% Complete</span>
            </div>
          </div>

          {progressPercentage > 0 && (
            <div className="mt-6 space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-muted-foreground">Your Progress</span>
                <span className="text-foreground">{completedModules} of {totalModules} modules completed</span>
              </div>
              <Progress value={progressPercentage} className="h-3 bg-blue-100" />
            </div>
          )}

          {showSaveButton && onSave && (
            <Button
              onClick={onSave}
              className="mt-6 bg-gradient-primary hover:shadow-soft transition-smooth"
              size="lg"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Clock className="mr-2 h-5 w-5 animate-spin" />
                  Saving Learning Path...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-5 w-5" />
                  Save This Learning Path
                </>
              )}
            </Button>
          )}
        </CardHeader>
      </Card>

      {/* Learning Modules */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Learning Modules</h2>
            <p className="text-muted-foreground">Follow these modules in order for the best learning experience</p>
          </div>
        </div>

        {learningPath.learning_modules.map((module, index) => (
          <Card 
            key={index} 
            className={`border-blue-100 bg-white/60 backdrop-blur-sm shadow-soft hover:shadow-card transition-smooth ${
              module.completed ? 'border-green-200 bg-green-50/50' : ''
            }`}
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    {onToggleComplete && (
                      <Checkbox
                        checked={module.completed || false}
                        onCheckedChange={() => onToggleComplete(index)}
                        className="mt-2"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {module.completed ? (
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-white" />
                          </div>
                        )}
                        <div>
                          <CardTitle className={`text-xl font-bold ${
                            module.completed ? 'text-green-700 line-through' : 'text-foreground'
                          }`}>
                            Module {index + 1}: {module.module_title}
                          </CardTitle>
                          <div className="flex items-center gap-4 mt-2">
                            <Badge variant="outline" className="flex items-center gap-1 border-blue-200">
                              <Clock className="h-3 w-3 text-education-orange" />
                              {module.estimated_time_weeks} week{module.estimated_time_weeks !== 1 ? 's' : ''}
                            </Badge>
                            <Badge variant="outline" className="border-purple-200">
                              {module.topics.length} topic{module.topics.length !== 1 ? 's' : ''}
                            </Badge>
                            <Badge variant="outline" className="border-green-200">
                              {module.resources.length} resource{module.resources.length !== 1 ? 's' : ''}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <CardDescription className="text-base text-muted-foreground leading-relaxed mt-3">
                        <Lightbulb className="inline h-4 w-4 mr-2 text-education-yellow" />
                        {module.objective}
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-0">
              {/* Topics Section */}
              <div className="bg-white/50 rounded-xl p-4 border border-blue-100">
                <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-education-blue" />
                  What You'll Learn
                </h4>
                <div className="grid gap-2 sm:grid-cols-2">
                  {module.topics.map((topic, topicIndex) => (
                    <div key={topicIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-education-blue rounded-full"></div>
                      <span className="text-foreground">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resources Section */}
              <div className="bg-white/50 rounded-xl p-4 border border-blue-100">
                <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Star className="h-4 w-4 text-education-orange" />
                  Learning Resources
                </h4>
                <div className="grid gap-3">
                  {module.resources.map((resource, resourceIndex) => (
                    <a
                      key={resourceIndex}
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-smooth group"
                    >
                      <div className="text-2xl">{getResourceIcon(resource.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-foreground group-hover:text-education-blue transition-colors">
                            {resource.name}
                          </span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-education-blue transition-colors" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-blue-200">
                            {resource.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Click to open resource
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-education-blue transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-center pt-2">
                <Button
                  variant="outline"
                  className="border-blue-200 text-education-blue hover:bg-blue-50 hover:border-blue-300"
                  disabled={!module.completed}
                >
                  {module.completed ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Module Completed!
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Start This Module
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};