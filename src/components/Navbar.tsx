import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  Sparkles, 
  LogOut, 
  LayoutDashboard, 
  FileText, 
  User as UserIcon, 
  ChevronDown, 
  GraduationCap, 
  BookOpen, 
  FlaskConical,
  LogIn
} from 'lucide-react';
import { User, DEPARTMENTS } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleDivisionsClick = (deptName: string) => {
    setDropdownOpen(false);
    navigate('/');
    // Smooth scroll to the faculties section
    setTimeout(() => {
      const el = document.getElementById('faculties');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav className="university-nav sticky top-0 z-50 bg-white px-6 py-4 flex items-center justify-between border-b border-slate-200/80 shadow-md">
      {/* Left Brand Area */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="p-2 bg-blue-900 rounded-lg text-white">
          <Sparkles className="w-5 h-5 text-amber-400" />
        </div>
        <span className="font-sans font-extrabold text-lg tracking-wider text-slate-900">
          APEX <span className="text-blue-700">ENGINEERING UNIVERSITY</span>
        </span>
      </div>

      {/* Center Public Links */}
      <div className="hidden lg:flex items-center gap-6 relative">
        <Link
          to="/"
          className={`text-sm font-semibold transition-colors ${
            location.pathname === '/' 
              ? 'text-blue-700' 
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Home
        </Link>
        
        <button
          onClick={() => {
            navigate('/');
            setTimeout(() => {
              const el = document.getElementById('faculties');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          Admissions Info
        </button>

        <button
          onClick={() => {
            navigate('/');
            setTimeout(() => {
              const el = document.getElementById('faculties');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer flex items-center gap-1.5"
        >
          <FlaskConical className="w-4 h-4 text-slate-400" />
          Research & Labs
        </button>

        {/* Dynamic Engineering Divisions Dropdown */}
        <div 
          className="relative"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button
            className={`text-sm font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
              dropdownOpen ? 'text-blue-700' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Engineering Divisions
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl py-3 grid grid-cols-1 gap-1 z-50">
              <div className="px-4 py-1.5 border-b border-slate-100 mb-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">FACULTIES & PROGRAMS</span>
              </div>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => handleDivisionsClick(dept.name)}
                  className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                >
                  {dept.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Portal Area */}
      <div className="flex items-center gap-6">
        {user ? (
          /* Logged In Controls */
          <div className="flex items-center gap-4">
            {user.role === 'student' && (
              <div className="flex items-center gap-3">
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    location.pathname === '/dashboard'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Status Dashboard
                </Link>
                <Link
                  to="/apply"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    location.pathname === '/apply'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Admission Form
                </Link>
              </div>
            )}

            {user.role === 'admin' && (
              <div className="flex items-center gap-3">
                <Link
                  to="/admin"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    location.pathname === '/admin'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admissions Console
                </Link>
              </div>
            )}

            <div className="h-5 w-[1px] bg-slate-200" />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                <UserIcon className="w-4 h-4 text-slate-600" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-slate-900 leading-3">{user.fullName}</div>
                <div className="mt-1">
                  <span className={`px-1.5 py-0.25 text-[9px] font-extrabold rounded tracking-wide uppercase ${
                    user.role === 'admin' 
                      ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {user.role}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all border border-slate-200 hover:border-rose-200 cursor-pointer"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Logged Out Public Buttons */
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              Student Portal
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
