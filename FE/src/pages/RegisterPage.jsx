import React, { useState } from 'react';
import { authApi } from '../api/authApi';

export default function RegisterPage(){
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await authApi.register({ userName, email, password });
      alert('Registered. Please login.');
      window.location.href = '/login';
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div style={{padding:20}}>
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div><input placeholder='user name' value={userName} onChange={e=>setUserName(e.target.value)} /></div>
        <div><input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button type='submit'>Register</button>
      </form>
    </div>
  );
}
