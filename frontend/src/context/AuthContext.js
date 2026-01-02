import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, isDemoMode } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemoMode()) {
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('token');
    if (token) {
      authAPI.me()
        .then(res => { setUser(res.data); localStorage.setItem('user', JSON.stringify(res.data)); })
        .catch(() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    localStorage.removeItem('workflowDemoMode');
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const signup = async (data) => {
    const res = await authAPI.signup(data);
    localStorage.removeItem('workflowDemoMode');
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const handleOAuthLogin = (token) => {
    localStorage.removeItem('workflowDemoMode');
    localStorage.setItem('token', token);

    authAPI.me()
        .then(res => {
          localStorage.setItem('user', JSON.stringify(res.data));
          setUser(res.data);
        })
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        });
  };

  const loginDemo = (role = 'ADMIN') => {
    const user = role === 'MEMBER'
      ? { id: 'demo-member', name: 'Jamie Lee', email: 'jamie@workflow.demo', role: 'MEMBER' }
      : { id: 'demo-admin', name: 'Alex Morgan', email: 'alex@workflow.demo', role: 'ADMIN' };
    localStorage.removeItem('token');
    localStorage.setItem('workflowDemoMode', 'true');
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('workflowDemoMode');
    setUser(null);
  };

  return (
      <AuthContext.Provider value={{
        user,
        login,
        loginDemo,
        signup,
        logout,
        loading,
        handleOAuthLogin,
        isAdmin: user?.role === 'ADMIN'
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
