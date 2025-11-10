import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './router/PrivateRoute';

export default function App(){
  return (
    <AuthProvider>
      <nav style={{padding:10}}>
        <Link to='/'>Home</Link> | <Link to='/login'>Login</Link> | <Link to='/register'>Register</Link> | <Link to='/profile'>Profile</Link>
      </nav>
      <Routes>
        <Route path='/' element={<div style={{padding:20}}>Welcome</div>} />
        <Route path='/login' element={<LoginPage/>} />
        <Route path='/register' element={<RegisterPage/>} />
        <Route path='/profile' element={<PrivateRoute><ProfilePage/></PrivateRoute>} />
      </Routes>
    </AuthProvider>
  );
}
