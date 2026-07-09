import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { User } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ApplicationForm from './pages/ApplicationForm';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Humne aapke dono naye TypeScript (.tsx) pages ko yahan perfectly import kar liya hai
import AdmissionInfo from './pages/AdmissionInfo';
import ResearchLabs from './pages/ResearchLabs';

export default function App() {
  // Initialize user authentication state from localStorage
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('antigravity_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('antigravity_token');
  });

  const handleLoginSuccess = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem('antigravity_user', JSON.stringify(newUser));
    localStorage.setItem('antigravity_token', newToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('antigravity_user');
    localStorage.removeItem('antigravity_token');
  };

  // Protected route sub-component for restricting access based on roles
  interface ProtectedRouteProps {
    children: React.ReactElement;
    allowedRole: 'student' | 'admin';
  }

  function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
    if (!user || !token) {
      return <Navigate to="/login" replace />;
    }

    if (user.role !== allowedRole) {
      // Redirect out-of-role users to their appropriate page
      return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
    }

    return children;
  }

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
        <Navbar user={user} onLogout={handleLogout} />

        <main className="flex-grow w-full relative">
          <Routes>
            {/* Public Home Route */}
            <Route path="/" element={<Home />} />

            {/* Public Informational Routes (Naye pages bina login ke bhi sab dekh sakeinge) */}
            <Route path="/admission-info" element={<AdmissionInfo />} />
            <Route path="/research-labs" element={<ResearchLabs />} />

            {/* Auth Routes */}
            <Route 
              path="/login" 
              element={
                user ? (
                  <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />
                ) : (
                  <Login onLoginSuccess={handleLoginSuccess} />
                )
              } 
            />
            <Route 
              path="/register" 
              element={
                user ? (
                  <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />
                ) : (
                  <Register onRegisterSuccess={handleLoginSuccess} />
                )
              } 
            />

            {/* Student Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute allowedRole="student">
                  <StudentDashboard user={user} token={token} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/apply" 
              element={
                <ProtectedRoute allowedRole="student">
                  <ApplicationForm user={user} token={token} />
                </ProtectedRoute>
              } 
            />

            {/* Admin Protected Routes */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard user={user} token={token} />
                </ProtectedRoute>
              } 
            />

            {/* Default Landing / Fallback Route */}
            <Route 
              path="*" 
              element={
                user ? (
                  <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
          </Routes>
        </main>

        {/* Footer info line */}
        <footer className="py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-500 font-sans relative z-10">
          <div className="flex items-center justify-center gap-1.5">
            <span className="font-semibold text-slate-700">Apex Engineering University Admission Portal</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-blue-600" /> Powered by Node, Express, React, & MongoDB</span>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}