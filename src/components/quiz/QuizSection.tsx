import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { QuizGenerator } from './QuizGenerator';
import { QuizPlayer } from './QuizPlayer';
import { AITutor } from './AITutor';
import { Quiz } from '../../services/quizService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Brain, 
  BookOpen, 
  Target, 
  Trophy, 
  MessageSquare,
  Sparkles,
  Zap
} from 'lucide-react';

export const QuizSection: React.FC = () => {
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(false);

  const handleQuizGenerated = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
  };

  const handleRestart = () => {
    setCurrentQuiz(null);
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="border-blue-100 bg-gradient-to-r from-blue-50 via-white to-orange-50 shadow-elegant overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-soft">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-foreground">Quiz & AI Tutor Dashboard</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Test your knowledge and get personalized help from K-Learn AI Assistant
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sparkles className="h-4 w-4 text-education-orange" />
                  <span>AI-Powered Learning</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="h-4 w-4 text-education-blue" />
                  <span>Real-time Feedback</span>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="border-green-200 text-green-700">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              K-Learn AI Online
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Tabs */}
      <Card className="border-blue-100 bg-white/90 backdrop-blur-sm shadow-soft">
        <CardContent className="p-6">
          <Tabs defaultValue="quiz" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-blue-50 border border-blue-200 p-1 rounded-xl">
              <TabsTrigger 
                value="quiz" 
                className="data-[state=active]:bg-white data-[state=active]:text-education-blue data-[state=active]:shadow-soft rounded-lg transition-all"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Interactive Quiz
              </TabsTrigger>
              <TabsTrigger 
                value="tutor"
                className="data-[state=active]:bg-white data-[state=active]:text-education-blue data-[state=active]:shadow-soft rounded-lg transition-all"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                K-Learn AI Tutor
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="quiz" className="space-y-6 mt-6">
              {!currentQuiz ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Create Your Personalized Quiz</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Generate a custom quiz tailored to your learning goals. Our AI will create questions 
                      based on your selected topics and difficulty level.
                    </p>
                  </div>
                  <QuizGenerator
                    onQuizGenerated={handleQuizGenerated}
                    loading={loading}
                    setLoading={setLoading}
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                      <Trophy className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Ready to Test Your Knowledge!</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Answer the questions and get instant feedback on your performance. 
                      Track your progress and identify areas for improvement.
                    </p>
                  </div>
                  <QuizPlayer
                    quiz={currentQuiz}
                    onRestart={handleRestart}
                  />
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="tutor" className="mt-6">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                    <MessageSquare className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Meet K-Learn AI Assistant</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Your personal AI tutor powered by advanced machine learning. Ask questions, 
                    get explanations, and receive personalized learning guidance 24/7.
                  </p>
                </div>
                <AITutor />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};