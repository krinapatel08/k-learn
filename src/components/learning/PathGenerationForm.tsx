import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Sparkles, Loader2, Target, Clock, User, Lightbulb } from 'lucide-react';
import { GeneratePathRequest } from '../../services/geminiService';

interface PathGenerationFormProps {
  onGenerate: (request: GeneratePathRequest) => void;
  loading: boolean;
}

export const PathGenerationForm: React.FC<PathGenerationFormProps> = ({
  onGenerate,
  loading,
}) => {
  const [formData, setFormData] = useState<GeneratePathRequest>({
    background: '',
    currentSkills: '',
    goal: '',
    timeline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  const handleInputChange = (field: keyof GeneratePathRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = formData.background && formData.currentSkills && formData.goal && formData.timeline;

  return (
    <Card className="shadow-card">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
          Generate Your Learning Path
        </CardTitle>
        <CardDescription>
          Tell us about yourself and your goals to create a personalized learning journey
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="background" className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Educational/Professional Background
            </Label>
            <Textarea
              id="background"
              placeholder="e.g., I have a degree in Computer Science and 2 years of experience in web development..."
              value={formData.background}
              onChange={(e) => handleInputChange('background', e.target.value)}
              className="min-h-[100px] resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currentSkills" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              Current Skills & Knowledge
            </Label>
            <Textarea
              id="currentSkills"
              placeholder="e.g., JavaScript, React, HTML/CSS, Basic Python, Project Management..."
              value={formData.currentSkills}
              onChange={(e) => handleInputChange('currentSkills', e.target.value)}
              className="min-h-[80px] resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal" className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Learning Goal
            </Label>
            <Textarea
              id="goal"
              placeholder="e.g., I want to become a full-stack developer specializing in AI applications..."
              value={formData.goal}
              onChange={(e) => handleInputChange('goal', e.target.value)}
              className="min-h-[80px] resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeline" className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Timeline
            </Label>
            <Select onValueChange={(value) => handleInputChange('timeline', value)} required>
              <SelectTrigger>
                <SelectValue placeholder="Select your preferred timeline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-3 months">1-3 months</SelectItem>
                <SelectItem value="3-6 months">3-6 months</SelectItem>
                <SelectItem value="6-12 months">6-12 months</SelectItem>
                <SelectItem value="1-2 years">1-2 years</SelectItem>
                <SelectItem value="2+ years">2+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full"
            disabled={!isFormValid || loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Your Path...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Learning Path
              </>
            )}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
};