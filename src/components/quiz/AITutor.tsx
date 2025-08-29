import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { MessageSquare, Send, Bot, ExternalLink, Lightbulb, User, Zap } from 'lucide-react';
import { askTutor, TutorResponse } from '../../services/quizService';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  response?: TutorResponse;
  timestamp: Date;
  expanded?: boolean;
}

const MAX_PREVIEW_CHARS = 280;

export const AITutor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm K-Learn AI Assistant, your personal learning companion. I'm here to help you with any questions about programming, study techniques, or learning concepts. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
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
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentQuestion('');
    setLoading(true);

    try {
      const tutorResponse = await askTutor(currentQuestion);
      const explanation = tutorResponse.explanation || tutorResponse.response || 'Here is a concise explanation.';

      const botMessage: Message = {
        id: Date.now() + 1,
        text: explanation,
        isUser: false,
        response: tutorResponse,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "Sorry, I couldn't process that. Please try again.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const quickQuestions = [
    "Explain React components simply",
    "Best way to learn JavaScript",
    "What are algorithms?",
    "How to improve problem solving?",
    "Study tips for exams",
    "Explain Python data types"
  ];

  const getPreview = (msg: Message) => {
    if (msg.expanded) return msg.text;
    if (msg.text.length <= MAX_PREVIEW_CHARS) return msg.text;
    return msg.text.slice(0, MAX_PREVIEW_CHARS) + '...';
  };

  const toggleExpand = (id: number) => {
    setMessages(prev => prev.map(m => (m.id === id ? { ...m, expanded: !m.expanded } : m)));
  };

  return (
    <div className="space-y-6">
      {/* Chat Container */}
      <Card className="border-blue-100 bg-white/90 backdrop-blur-sm shadow-soft overflow-hidden">
        <CardHeader className="pb-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-soft">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-foreground">K-Learn AI Assistant</CardTitle>
              <CardDescription className="text-muted-foreground">
                Your personal AI tutor for learning and problem-solving
              </CardDescription>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-muted-foreground">Online</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-blue-50/30 to-purple-50/30">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md ${message.isUser ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start gap-3 ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isUser 
                        ? 'bg-gradient-primary' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}>
                      {message.isUser ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-white" />
                      )}
                    </div>

                    {/* Message Content */}
                    <div className={`flex-1 ${message.isUser ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-block px-4 py-3 rounded-2xl ${
                        message.isUser 
                          ? 'bg-gradient-primary text-white shadow-soft' 
                          : 'bg-white border border-blue-200 text-foreground shadow-soft'
                      }`}>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{getPreview(message)}</p>
                        
                        {/* Show more/less */}
                        {!message.isUser && message.text.length > MAX_PREVIEW_CHARS && (
                          <div className="mt-2">
                            <button
                              type="button"
                              onClick={() => toggleExpand(message.id)}
                              className="text-xs text-education-blue hover:underline"
                            >
                              {message.expanded ? 'Show less' : 'Show more'}
                            </button>
                          </div>
                        )}

                        {/* Timestamp */}
                        <div className={`text-xs mt-2 ${
                          message.isUser ? 'text-white/70' : 'text-muted-foreground'
                        }`}>
                          {formatTime(message.timestamp)}
                        </div>
                      </div>

                      {/* Suggestions / Resources (collapsed into concise badges) */}
                      {message.response && !message.isUser && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {(message.response.suggestions || []).slice(0, 3).map((suggestion, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-blue-200 bg-white/80">
                              {suggestion}
                            </Badge>
                          ))}
                          {(message.response.resources || []).slice(0, 2).map((resource, index) => (
                            <a
                              key={index}
                              href={resource.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-education-blue hover:text-education-orange"
                            >
                              {resource.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white border border-blue-200 px-4 py-3 rounded-2xl shadow-soft">
                    <div className="flex items-center gap-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-education-blue rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-education-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-education-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">K-Learn AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          <div className="p-4 bg-white/50 border-t border-blue-100">
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4 text-education-orange" />
                Quick Questions
              </h4>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentQuestion(question)}
                    disabled={loading}
                    className="text-xs border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Input Form */}
          <div className="border-t border-blue-100 p-4 bg-white/80">
            <form onSubmit={handleSendQuestion} className="flex gap-3">
              <Input
                value={currentQuestion}
                onChange={(e) => setCurrentQuestion(e.target.value)}
                placeholder="Ask K-Learn AI anything about your studies..."
                disabled={loading}
                className="flex-1 border-blue-200 focus:border-blue-400 focus:ring-blue-400"
              />
              <Button 
                type="submit" 
                disabled={loading || !currentQuestion.trim()}
                className="bg-gradient-primary hover:shadow-soft transition-smooth"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};