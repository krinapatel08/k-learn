import React from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthPage } from '../components/auth/AuthPage';
import { Dashboard } from '../components/dashboard/Dashboard';

const Index = () => {
  const { currentUser } = useAuth();

  return currentUser ? <Dashboard /> : <AuthPage />;
};

export default Index;
