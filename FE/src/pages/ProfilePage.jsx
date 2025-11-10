import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { authApi } from '../api/authApi';

export default function ProfilePage(){
  const { user, logout, fetchMe } = useAuth();
  const [me, setMe] = useState(user);

  useEffect(() => {
    (async ()=> {
      const data = await fetchMe();
      setMe(data);
    })();
  }, []);

  return (
    <div style={{padding:20}}>
      <h3>Profile</h3>
      {me ? (
        <div>
          <div>ID: {me.id}</div>
          <div>Name: {me.userName}</div>
          <div>Email: {me.email}</div>
          <button onClick={logout}>Logout</button>
        </div>
      ) : <div>Loading...</div>}
    </div>
  );
}
