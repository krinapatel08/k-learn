import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { QuizGenerator } from './QuizGenerator';
import { QuizPlayer } from './QuizPlayer';
import { AITutor } from './AITutor';
import { Quiz } from '../../services/quizService';
import quizIllustration from '../../assets/quiz-illustration.jpg';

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
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 text-white">
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl font-bold mb-4">Quiz & AI Tutor</h1>
            <p className="text-lg opacity-90 mb-6">
              Test your knowledge with AI-generated quizzes and get personalized help from our AI tutor.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Custom Quiz Generation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Instant Explanations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>AI Tutor Support</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={quizIllustration} 
              alt="Quiz illustration" 
              className="w-full h-64 object-cover rounded-lg shadow-elegant"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="quiz" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="quiz">Interactive Quiz</TabsTrigger>
          <TabsTrigger value="tutor">AI Tutor</TabsTrigger>
        </TabsList>
        
        <TabsContent value="quiz" className="space-y-6">
          {!currentQuiz ? (
            <QuizGenerator
              onQuizGenerated={handleQuizGenerated}
              loading={loading}
              setLoading={setLoading}
            />
          ) : (
            <QuizPlayer
              quiz={currentQuiz}
              onRestart={handleRestart}
            />
          )}
        </TabsContent>
        
        <TabsContent value="tutor">
          <AITutor />
        </TabsContent>
      </Tabs>
    </div>
  );
};