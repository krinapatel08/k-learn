import React, { useState } from 'react';
import { Login } from './Login';
import { Signup } from './Signup';

export const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <>
      {isLogin ? (
        <Login onToggleForm={toggleForm} />
      ) : (
        <Signup onToggleForm={toggleForm} />
      )}
    </>
  );
};