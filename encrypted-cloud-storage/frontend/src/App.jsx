import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App(){
  const [user, setUser] = useState(null);
  function handleLogin(u) { setUser(u); }
  return (
    <div className="min-h-screen bg-gray-50">
      {user ? <Dashboard /> : <Login onLogin={handleLogin} />}
    </div>
  );
}
