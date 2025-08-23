import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { MessageSquare, Send, Bot, ExternalLink, Lightbulb } from 'lucide-react';
import { askTutor, TutorResponse } from '../../services/quizService';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  response?: TutorResponse;
}

export const AITutor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your AI tutor. Ask me anything about your studies - concepts, problem-solving, study tips, or specific questions!",
      isUser: false,
    }
  ]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      text: currentQuestion,
      isUser: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentQuestion('');
    setLoading(true);

    try {
      const tutorResponse = await askTutor(currentQuestion);
      
      const botMessage: Message = {
        id: Date.now() + 1,
        text: tutorResponse.response,
        isUser: false,
        response: tutorResponse,
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "I'm sorry, I encountered an error. Please try asking your question again.",
        isUser: false,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
            <Bot className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">AI Tutor</CardTitle>
          <CardDescription>
            Get personalized help with your learning journey
          </CardDescription>
        </CardHeader>
      </Card>

      <Card className="shadow-card">
        <CardContent className="p-6">
          {/* Chat Messages */}
          <div className="space-y-4 max-h-96 overflow-y-auto mb-6">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isUser 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-accent'
                }`}>
                  <div className="flex items-start gap-2">
                    {!message.isUser && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <div className="flex-1">
                      <p className="text-sm">{message.text}</p>
                      
                      {message.response && (
                        <div className="mt-4 space-y-3">
                          {/* Suggestions */}
                          {message.response.suggestions && message.response.suggestions.length > 0 && (
                            <div>
                              <div className="flex items-center gap-1 mb-2">
                                <Lightbulb className="h-3 w-3" />
                                <span className="text-xs font-medium">Suggestions:</span>
                              </div>
                              <div className="space-y-1">
                                {message.response.suggestions.map((suggestion, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs mr-1 mb-1">
                                    {suggestion}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Resources */}
                          {message.response.resources && message.response.resources.length > 0 && (
                            <div>
                              <div className="flex items-center gap-1 mb-2">
                                <ExternalLink className="h-3 w-3" />
                                <span className="text-xs font-medium">Resources:</span>
                              </div>
                              <div className="space-y-1">
                                {message.response.resources.map((resource, index) => (
                                  <a
                                    key={index}
                                    href={resource.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-xs text-primary hover:underline"
                                  >
                                    {resource.name} ({resource.type})
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {message.isUser && <MessageSquare className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-accent px-4 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendQuestion} className="flex gap-2">
            <Input
              value={currentQuestion}
              onChange={(e) => setCurrentQuestion(e.target.value)}
              placeholder="Ask me anything about your studies..."
              disabled={loading}
              className="flex-1"
            />
            <Button type="submit" disabled={loading || !currentQuestion.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};