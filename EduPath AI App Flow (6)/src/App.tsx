import { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { SemesterPlanner } from './components/SemesterPlanner';
import { DegreeAudit } from './components/DegreeAudit';
import { ScenarioPlanner } from './components/ScenarioPlanner';
import { PrerequisiteMap } from './components/PrerequisiteMap';
import { RecommendationEngine } from './components/RecommendationEngine';
import { AdvisorCollaboration } from './components/AdvisorCollaboration';
import { EduBot, FloatingChatButton } from './components/EduBot';
import { CareerPathways } from './components/CareerPathways';
import { AlertCenter } from './components/AlertCenter';
import { AdvisorScheduling } from './components/AdvisorScheduling';
import { StudentProfile } from './types';
import { getDegreeRequirements } from './data/mockData';
import { preloadAllCourses } from './data/courseLoader';
import { Toaster } from './components/ui/sonner';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './components/ui/dialog';

type View = 'onboarding' | 'dashboard' | 'planner' | 'audit' | 'scenarios' | 'prerequisites' | 'recommendations' | 'advisor' | 'chat' | 'pathways' | 'alerts' | 'scheduling';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [showChatDialog, setShowChatDialog] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);

  // Preload all courses from Supabase on app startup
  useEffect(() => {
    console.log('🚀 OnTrac - Initializing course database...');
    preloadAllCourses().then(() => {
      console.log('✅ Course database ready!');
    });
  }, []);

  const handleOnboardingComplete = (profile: StudentProfile) => {
    setStudentProfile(profile);
    setShowOnboarding(false);
  };

  const handleOnboardingSkip = () => {
    // Create a default profile for demo purposes
    const defaultProfile: StudentProfile = {
      name: 'Demo Student',
      school: 'State University',
      major: 'Computer Science',
      classStanding: 'Sophomore',
      workloadPreference: 'Full-time',
      constraints: {},
      interests: []
    };
    setStudentProfile(defaultProfile);
    setShowOnboarding(false);
  };

  const navigateToView = (view: View) => {
    if (view === 'chat') {
      setShowChatDialog(true);
    } else {
      setCurrentView(view);
    }
  };

  const handleProfileUpdate = (updatedProfile: StudentProfile) => {
    setStudentProfile(updatedProfile);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Onboarding Overlay */}
      {showOnboarding && (
        <Onboarding 
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      )}

      <div className="max-w-7xl mx-auto p-0 sm:p-4 md:p-6">
        {currentView === 'dashboard' && studentProfile && (
          <Dashboard 
            profile={studentProfile} 
            requirements={getDegreeRequirements(studentProfile.major)}
            onNavigate={navigateToView}
            onProfileUpdate={handleProfileUpdate}
          />
        )}

        {currentView === 'planner' && studentProfile && (
          <SemesterPlanner 
            major={studentProfile.major}
            onBack={() => setCurrentView('dashboard')} 
          />
        )}

        {currentView === 'audit' && studentProfile && (
          <DegreeAudit 
            requirements={getDegreeRequirements(studentProfile.major)}
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'scenarios' && studentProfile && (
          <ScenarioPlanner onBack={() => setCurrentView('dashboard')} />
        )}

        {currentView === 'prerequisites' && studentProfile && (
          <PrerequisiteMap 
            major={studentProfile.major}
            onBack={() => setCurrentView('dashboard')} 
          />
        )}

        {currentView === 'recommendations' && studentProfile && (
          <RecommendationEngine 
            profile={studentProfile}
            onBack={() => setCurrentView('dashboard')} 
          />
        )}

        {currentView === 'advisor' && studentProfile && (
          <AdvisorCollaboration 
            profile={studentProfile}
            onBack={() => setCurrentView('dashboard')} 
          />
        )}

        {currentView === 'chat' && studentProfile && (
          <EduBot 
            isFullPage 
            profile={studentProfile}
            onClose={() => setCurrentView('dashboard')} 
          />
        )}

        {currentView === 'pathways' && studentProfile && (
          <CareerPathways onBack={() => setCurrentView('dashboard')} />
        )}

        {currentView === 'alerts' && studentProfile && (
          <AlertCenter 
            onBack={() => setCurrentView('dashboard')}
            onOpenChat={() => setShowChatDialog(true)}
          />
        )}

        {currentView === 'scheduling' && studentProfile && (
          <AdvisorScheduling onBack={() => setCurrentView('dashboard')} />
        )}
      </div>

      {/* Floating Chat Button - shown on all screens except onboarding and full chat page */}
      {currentView !== 'onboarding' && currentView !== 'chat' && (
        <FloatingChatButton onClick={() => setShowChatDialog(true)} />
      )}

      {/* Chat Dialog */}
      <Dialog open={showChatDialog} onOpenChange={setShowChatDialog}>
        <DialogContent className="w-[95vw] max-w-4xl h-[85vh] md:h-[80vh] p-0">
          <DialogTitle className="sr-only">OnTracBot AI Assistant</DialogTitle>
          <DialogDescription className="sr-only">
            Chat with OnTracBot AI to get personalized help with course planning, schedule conflicts, career guidance, and advisor preparation using natural language processing.
          </DialogDescription>
          <EduBot 
            profile={studentProfile || undefined}
            onClose={() => setShowChatDialog(false)} 
          />
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  );
}
