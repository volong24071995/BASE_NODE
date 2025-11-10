import React, { createContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const login = ({ accessToken, refreshToken, user }) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setUser(user);
  };

  const logout = async () => {
    try {
      const uid = user?.id;
      await authApi.logout({ userId: uid });
    } catch (e) {}
    localStorage.clear();
    setUser(null);
    window.location.href = '/login';
  };

  const fetchMe = async () => {
    try {
      const { data } = await authApi.me();
      setUser(data.user);
      return data.user;
    } catch (e) {
      return null;
    }
  };

  return <AuthContext.Provider value={{ user, login, logout, fetchMe }}>{children}</AuthContext.Provider>;
};
