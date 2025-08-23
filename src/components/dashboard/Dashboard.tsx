import React, { useState, useEffect } from 'react';
import { DashboardSidebar, DashboardSection } from './DashboardSidebar';
import { MobileDashboard } from './MobileDashboard';
import { PathGenerationForm } from '../learning/PathGenerationForm';
import { LearningPathDisplay } from '../learning/LearningPathDisplay';
import { SavedPathsList } from '../learning/SavedPathsList';
import { Message, MessageType } from '../ui/message';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Brain, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { 
  generateLearningPath, 
  GeneratePathRequest, 
  LearningPath 
} from '../../services/geminiService';
import {
  saveLearningPath,
  getSavedLearningPaths,
  updateLearningPath,
  deleteLearningPath,
} from '../../services/firestoreService';

export const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeSection, setActiveSection] = useState<DashboardSection>('generate');
  const [currentPath, setCurrentPath] = useState<LearningPath | null>(null);
  const [savedPaths, setSavedPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingSavedPaths, setLoadingSavedPaths] = useState(false);
  const [message, setMessage] = useState<{
    type: MessageType;
    text: string;
  } | null>(null);

  // ... keep existing code (load saved paths and all handlers)

  const showMessage = (type: MessageType, text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const loadSavedPaths = async () => {
    if (!currentUser) return;
    
    try {
      setLoadingSavedPaths(true);
      const paths = await getSavedLearningPaths(currentUser.uid);
      setSavedPaths(paths);
    } catch (error) {
      showMessage('error', 'Failed to load saved learning paths');
      console.error('Error loading saved paths:', error);
    } finally {
      setLoadingSavedPaths(false);
    }
  };

  const handleGeneratePath = async (request: GeneratePathRequest) => {
    try {
      setLoading(true);
      const path = await generateLearningPath(request);
      setCurrentPath(path);
      showMessage('success', 'Learning path generated successfully!');
    } catch (error) {
      showMessage('error', 'Failed to generate learning path. Please try again.');
      console.error('Error generating path:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePath = async () => {
    if (!currentPath || !currentUser) return;

    try {
      setSaving(true);
      const pathId = await saveLearningPath(currentUser.uid, currentPath);
      setCurrentPath({ ...currentPath, id: pathId });
      showMessage('success', 'Learning path saved successfully!');
      
      // Refresh saved paths if we're on that section
      if (activeSection === 'saved') {
        loadSavedPaths();
      }
    } catch (error) {
      showMessage('error', 'Failed to save learning path');
      console.error('Error saving path:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleLoadPath = (path: LearningPath) => {
    setCurrentPath(path);
    setActiveSection('generate');
    showMessage('info', 'Learning path loaded successfully!');
  };

  const handleDeletePath = async (pathId: string) => {
    if (!currentUser) return;

    try {
      await deleteLearningPath(currentUser.uid, pathId);
      setSavedPaths(prev => prev.filter(path => path.id !== pathId));
      showMessage('success', 'Learning path deleted successfully!');
    } catch (error) {
      showMessage('error', 'Failed to delete learning path');
      console.error('Error deleting path:', error);
    }
  };

  const handleToggleComplete = async (moduleIndex: number) => {
    if (!currentPath || !currentUser) return;

    const updatedPath = {
      ...currentPath,
      learning_modules: currentPath.learning_modules.map((module, index) => 
        index === moduleIndex 
          ? { ...module, completed: !module.completed }
          : module
      ),
    };

    setCurrentPath(updatedPath);

    // Save to Firestore if path has an ID
    if (currentPath.id) {
      try {
        await updateLearningPath(currentUser.uid, currentPath.id, updatedPath);
        showMessage('success', 'Progress updated successfully!');
      } catch (error) {
        showMessage('error', 'Failed to update progress');
        console.error('Error updating progress:', error);
      }
    }
  };

  // Load saved paths when component mounts or when switching to saved section
  useEffect(() => {
    if (activeSection === 'saved' && currentUser) {
      loadSavedPaths();
    }
  }, [activeSection, currentUser]);

  const renderContent = () => {
    switch (activeSection) {
      case 'generate':
        return (
          <div className="space-y-8">
            {!currentPath ? (
              <PathGenerationForm
                onGenerate={handleGeneratePath}
                loading={loading}
              />
            ) : (
              <LearningPathDisplay
                learningPath={currentPath}
                onSave={handleSavePath}
                onToggleComplete={handleToggleComplete}
                saving={saving}
                showSaveButton={!currentPath.id}
              />
            )}
          </div>
        );

      case 'saved':
        return (
          <SavedPathsList
            savedPaths={savedPaths}
            onLoad={handleLoadPath}
            onDelete={handleDeletePath}
            loading={loadingSavedPaths}
          />
        );

      case 'quiz':
        return (
          <Card className="text-center py-12 gradient-card">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Quiz & Tutor</CardTitle>
              <CardDescription className="text-lg">
                Interactive quizzes and AI tutoring features are coming soon!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We're working on bringing you personalized quizzes and an AI tutor 
                to help reinforce your learning. Stay tuned for updates!
              </p>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  const content = (
    <>
      {/* Message Banner */}
      {message && (
        <div className="p-4 border-b lg:border-b-0 lg:mb-4">
          <Message
            type={message.type}
            message={message.text}
            onClose={() => setMessage(null)}
          />
        </div>
      )}

      {/* Content Area */}
      <div className="p-4 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Layout */}
      <div className="lg:hidden">
        <MobileDashboard
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        >
          {content}
        </MobileDashboard>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex min-h-screen bg-background">
        {/* Sidebar */}
        <DashboardSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {content}
        </div>
      </div>
    </>
  );
};