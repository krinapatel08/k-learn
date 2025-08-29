import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthPage } from '../components/auth/AuthPage';
import { Dashboard } from '../components/dashboard/Dashboard';
import { Button } from '../components/ui/button';

const Index = () => {
  const { currentUser } = useAuth();
  const [showHome, setShowHome] = useState(true);
  const prevUserRef = useRef<unknown | null>(null);

  useEffect(() => {
    const prevUser = prevUserRef.current;
    // If user transitioned from logged out to logged in in this session, go to dashboard
    if (!prevUser && currentUser) {
      setShowHome(false);
    }
    // If user signed out, return to home/auth page
    if (!currentUser) {
      setShowHome(true);
    }
    prevUserRef.current = currentUser;
  }, [currentUser]);

  if (showHome) {
    return (
      <>
        <AuthPage />
        {currentUser && (
          <div className="fixed bottom-4 inset-x-0 flex justify-center">
            <Button onClick={() => setShowHome(false)} variant="hero">
              Continue to Dashboard
            </Button>
          </div>
        )}
      </>
    );
  }

  return <Dashboard />;
};

export default Index;
