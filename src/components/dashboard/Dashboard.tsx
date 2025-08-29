import React, { useState, useEffect } from 'react';
import { DashboardSidebar, DashboardSection } from './DashboardSidebar';
import { MobileDashboard } from './MobileDashboard';
import { PathGenerationForm } from '../learning/PathGenerationForm';
import { LearningPathDisplay } from '../learning/LearningPathDisplay';
import { SavedPathsList } from '../learning/SavedPathsList';
import { QuizSection } from '../quiz/QuizSection';
import { Message, MessageType } from '../ui/message';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Brain, Sparkles, TrendingUp, Target, BookOpen, AlertCircle } from 'lucide-react';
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
  const [loadedFromSaved, setLoadedFromSaved] = useState(false);
  const [message, setMessage] = useState<{
    type: MessageType;
    text: string;
  } | null>(null);

  const showMessage = (type: MessageType, text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const loadSavedPaths = async () => {
    if (!currentUser) {
      console.log('No current user, skipping loadSavedPaths');
      return;
    }
    
    try {
      console.log('Loading saved paths for user:', currentUser.uid);
      setLoadingSavedPaths(true);
      const paths = await getSavedLearningPaths(currentUser.uid);
      console.log('Loaded paths:', paths);
      
      // Filter out invalid paths and ensure they have required properties
      const validPaths = paths.filter(path => 
        path && 
        path.id && 
        path.learning_modules && 
        Array.isArray(path.learning_modules)
      );
      
      setSavedPaths(validPaths);
    } catch (error) {
      console.error('Error loading saved paths:', error);
      showMessage('error', 'Failed to load saved learning paths. Please try refreshing the page.');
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
        await loadSavedPaths();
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
    setLoadedFromSaved(true);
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

  // Load saved paths when component mounts
  useEffect(() => {
    if (currentUser) {
      loadSavedPaths();
    }
  }, [currentUser]);

  // Load saved paths when switching to saved section
  useEffect(() => {
    if (activeSection === 'saved' && currentUser) {
      loadSavedPaths();
    }
    // When user navigates to Generate without explicitly loading, show the form
    if (activeSection === 'generate' && !loadedFromSaved) {
      setCurrentPath(null);
    }
    // Reset the flag when leaving Generate
    if (activeSection !== 'generate' && loadedFromSaved) {
      setLoadedFromSaved(false);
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
            {currentPath && (
              <div>
                <button
                  className="mt-2 text-sm text-blue-600 hover:underline"
                  onClick={() => {
                    setCurrentPath(null);
                    setLoadedFromSaved(false);
                  }}
                >
                  Start a new path
                </button>
              </div>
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
        return <QuizSection />;

      default:
        return null;
    }
  };

  const renderDashboardStats = () => {
    const totalPaths = savedPaths.length;
    const totalModules = savedPaths.reduce((sum, path) => {
      if (path.learning_modules && Array.isArray(path.learning_modules)) {
        return sum + path.learning_modules.length;
      }
      return sum;
    }, 0);
    const completedModules = savedPaths.reduce((sum, path) => {
      if (path.learning_modules && Array.isArray(path.learning_modules)) {
        return sum + path.learning_modules.filter(m => m.completed).length;
      }
      return sum;
    }, 0);
    const progressPercentage = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-blue-100 bg-white/50 backdrop-blur-sm shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-soft">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Paths</p>
                <p className="text-2xl font-bold text-foreground">{totalPaths}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-100 bg-white/50 backdrop-blur-sm shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center shadow-soft">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Modules</p>
                <p className="text-2xl font-bold text-foreground">{totalModules}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-100 bg-white/50 backdrop-blur-sm shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-soft">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Progress</p>
                <p className="text-2xl font-bold text-foreground">{Math.round(progressPercentage)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const content = (
    <>
      {/* Message Banner */}
      {message && (
        <div className="p-4 border-b border-blue-100 lg:border-b-0 lg:mb-4">
          <Message
            type={message.type}
            message={message.text}
            onClose={() => setMessage(null)}
          />
        </div>
      )}

      {/* Content Area */}
      <div className="p-6 lg:p-8 bg-gradient-to-br from-blue-50/50 via-white to-orange-50/50 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Dashboard Stats */}
          {activeSection === 'saved' && renderDashboardStats()}
          
          {/* Main Content */}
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
      <div className="hidden lg:flex min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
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