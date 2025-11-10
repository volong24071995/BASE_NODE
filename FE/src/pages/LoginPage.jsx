import React, { useState } from 'react';
import { authApi } from '../api/authApi';
import useAuth from '../hooks/useAuth';

export default function LoginPage(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await authApi.login({ email, password });
      login({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user });
      window.location.href = '/profile';
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div style={{padding:20}}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div><input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button type='submit'>Login</button>
      </form>
    </div>
  );
}
