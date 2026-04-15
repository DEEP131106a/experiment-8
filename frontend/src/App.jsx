import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home as HomeIcon, 
  Lock, 
  ShieldCheck, 
  Layout, 
  LogOut, 
  UserCircle,
  Menu,
  X
} from 'lucide-react';

import Home from './pages/Home';
import Login from './pages/Login';
import Exp1 from './pages/Exp1';
import Exp2 from './pages/Exp2';
import Exp3 from './pages/Exp3';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  let user = {};
  try {
    const userStr = localStorage.getItem('user');
    if (userStr && userStr !== 'undefined') {
      user = JSON.parse(userStr);
    }
  } catch (e) {
    console.error("Error parsing user data");
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <HomeIcon size={20} /> },
    { path: '/exp1', label: 'Validation', icon: <Layout size={20} /> },
    { path: '/exp2', label: 'JWT Security', icon: <Lock size={20} /> },
    { path: '/exp3', label: 'RBAC Console', icon: <ShieldCheck size={20} /> },
  ];

  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen flex bg-[#020617]">
      <div className="mesh-bg" />
      
      {!isLoginPage && (
        <aside className="w-64 glass m-4 border border-white/5 h-[calc(100vh-2rem)] sticky top-4 flex flex-col p-6 z-50">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-9 h-9 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
              <ShieldCheck size={22} />
            </div>
            <span className="font-bold text-lg tracking-tight">ExpHub v8</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  location.pathname === item.path 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-text-dim hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            ))}
          </nav>

          {token && (
            <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
              <div className="flex items-center gap-3 px-2">
                <UserCircle className="text-text-dim" size={32} />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold truncate">{user.name || 'Guest'}</p>
                  <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">{localStorage.getItem('role') || 'n/a'}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-red-500/10 text-red-500 rounded-xl text-xs font-bold hover:bg-red-500/20 transition-all border border-red-500/20"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      )}

      <main className={`flex-1 ${isLoginPage ? '' : 'p-8 lg:p-12'}`}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/exp1" element={
              <ProtectedRoute>
                <Exp1 />
              </ProtectedRoute>
            } />
            <Route path="/exp2" element={
              <ProtectedRoute>
                <Exp2 />
              </ProtectedRoute>
            } />
            <Route path="/exp3" element={
              <ProtectedRoute>
                <Exp3 />
              </ProtectedRoute>
            } />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
