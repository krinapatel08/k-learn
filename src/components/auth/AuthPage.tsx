import React, { useState } from 'react';
import { Login } from './Login';
import { Signup } from './Signup';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Brain, 
  Sparkles, 
  Target, 
  Users, 
  Zap, 
  BookOpen, 
  Trophy,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Clock,
  Award,
  Globe,
  Mail,
  Phone,
  MapPin,
  Star,
  TrendingUp,
  Shield,
  Heart,
  Play,
  BarChart3,
  Rocket,
  Eye,
  Code,
  Database,
  Cpu
} from 'lucide-react';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Learning",
      description: "Personalized learning paths tailored to your goals",
      color: "text-education-blue"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Goal-Oriented Planning", 
      description: "Structured roadmaps for your learning objectives",
      color: "text-education-orange"
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Interactive Quizzes",
      description: "Test your knowledge with AI-generated assessments",
      color: "text-education-green"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "AI Tutor Support",
      description: "Get instant help from your personal AI tutor",
      color: "text-education-purple"
    }
  ];

  const stats = [
    { number: "10K+", label: "Active Learners", icon: <Users className="h-4 w-4" /> },
    { number: "500+", label: "Learning Paths", icon: <BookOpen className="h-4 w-4" /> },
    { number: "95%", label: "Success Rate", icon: <Trophy className="h-4 w-4" /> },
    { number: "24/7", label: "AI Support", icon: <Clock className="h-4 w-4" /> }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Computer Science Student",
      content: "K-Learn transformed my learning experience. The AI-generated paths are incredibly personalized!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Software Developer",
      content: "The interactive quizzes and AI tutor helped me master complex concepts quickly.",
      rating: 5
    }
  ];

  const highlights = [
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Fast Learning",
      description: "Accelerate your learning with AI-powered personalized paths"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Visual Progress",
      description: "Track your progress with beautiful charts and analytics"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Smart Analytics",
      description: "Get insights into your learning patterns and performance"
    }
  ];

  const techStack = [
    { icon: <Code className="h-6 w-6" />, name: "React & TypeScript" },
    { icon: <Database className="h-6 w-6" />, name: "Firebase" },
    { icon: <Cpu className="h-6 w-6" />, name: "Google Gemini AI" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Navigation */}
      <nav className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-soft">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                K-Learn
              </h1>
              <p className="text-sm text-muted-foreground">AI Learning Platform</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-10 lg:py-14">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Hero Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge className="bg-white/80 text-foreground border shadow-soft w-fit">
                  <Sparkles className="mr-2 h-4 w-4 text-education-orange" />
                  Powered by Advanced AI
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Your Personal
                  <span className="block bg-gradient-primary bg-clip-text text-transparent">
                    Learning Journey
                  </span>
                  <span className="block">Starts Here</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                  Transform your learning experience with AI-powered personalized paths, 
                  interactive quizzes, and intelligent tutoring designed for your success.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-gradient-primary hover:shadow-soft text-white">
                    Start Learning Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-blue-200 text-education-blue hover:bg-blue-50">
                    <Play className="mr-2 h-4 w-4" />
                    Watch Demo
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border shadow-soft">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="text-education-blue">
                        {stat.icon}
                      </div>
                      <span className="text-2xl font-bold text-foreground">{stat.number}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Auth Form */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
                  <CardHeader className="text-center space-y-4 pb-6">
                    <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow">
                      <Brain className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-foreground">
                        {isLogin ? 'Welcome Back' : 'Join K-Learn'}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {isLogin 
                          ? 'Continue your learning journey' 
                          : 'Start your personalized learning journey today'
                        }
                      </CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {isLogin ? (
                      <Login onToggleForm={() => setIsLogin(false)} />
                    ) : (
                      <Signup onToggleForm={() => setIsLogin(true)} />
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-white/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={index} className="border-blue-100 bg-white/80 backdrop-blur-sm shadow-soft hover:shadow-card transition-smooth">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                    {highlight.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Choose K-Learn?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of education with our cutting-edge AI-powered learning platform
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border shadow-soft hover:shadow-card transition-smooth group">
                <div className="flex items-start space-x-4">
                  <div className={`${feature.color} mt-1 group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Built with Modern Technology</h2>
            <p className="text-lg text-muted-foreground">Powered by cutting-edge tools and AI</p>
          </div>
          <div className="flex justify-center items-center gap-8">
            {techStack.map((tech, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/80 rounded-xl px-6 py-4 shadow-soft">
                <div className="text-education-blue">{tech.icon}</div>
                <span className="font-semibold text-foreground">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What Our Learners Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied learners who have transformed their education with K-Learn
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-blue-100 bg-white/80 backdrop-blur-sm shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white/80 backdrop-blur-sm border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
                    K-Learn
                  </h3>
                  <p className="text-sm text-muted-foreground">AI Learning Platform</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering learners with AI-driven personalized education experiences.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-4 w-4 text-education-blue" />
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="h-4 w-4 text-education-green" />
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-education-orange" />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              </ul>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">AI Learning Paths</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Interactive Quizzes</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Progress Tracking</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">AI Tutor</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>krina.patel@k-learn.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+91 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Ahmedabad, Gujarat, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-100 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2025 K-Learn. Developed by Krina Patel. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-education-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-education-orange/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-education-green/3 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};