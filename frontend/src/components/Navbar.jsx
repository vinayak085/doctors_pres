import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity, LogOut, User, FileText } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getProfilePicUrl = (path) => {
    if (!path) return null;
    return `https://doctors-pres.onrender.com${path}`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/85 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3.5 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-tr from-teal-400 to-cyan-500 p-2 rounded-xl text-slate-950 group-hover:scale-105 transition-transform duration-300 shadow-md shadow-teal-500/10">
            <Activity className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-teal-200 via-cyan-300 to-emerald-400 bg-clip-text text-transparent tracking-wide">
            CareFlow
          </span>
        </Link>

        {/* User Info / Controls */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Dashboard indicator */}
              <Link 
                to={user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard'} 
                className="hidden md:flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-teal-400 transition-colors"
              >
                <FileText className="h-4 w-4" />
                Dashboard
              </Link>

              <span className="h-4 w-[1px] bg-slate-800 hidden md:block"></span>

              {/* User Profile Info */}
              <div className="flex items-center gap-2.5">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-semibold text-slate-100">{user.name}</div>
                  <div className="text-xs text-slate-400 capitalize">
                    {user.role === 'doctor' ? `Dr. | ${user.specialty}` : 'Patient'}
                  </div>
                </div>

                {/* Profile Pic / Avatar */}
                {getProfilePicUrl(user.profilePic) ? (
                  <img 
                    src={getProfilePicUrl(user.profilePic)} 
                    alt={user.name} 
                    className="h-10 w-10 rounded-xl object-cover ring-2 ring-teal-500/50 shadow-md shadow-teal-500/20"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 font-bold ring-2 ring-teal-500/20">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Logout Button */}
              <button 
                onClick={handleLogout}
                className="flex items-center justify-center p-2 rounded-xl bg-slate-800/80 hover:bg-rose-500/10 hover:text-rose-400 border border-slate-700/50 hover:border-rose-500/20 transition-all duration-300 group cursor-pointer"
                title="Logout"
              >
                <LogOut className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                to="/doctor/auth" 
                className="text-xs sm:text-sm font-medium text-slate-300 hover:text-teal-400 transition-colors"
              >
                Doctor Portal
              </Link>
              <span className="h-3 w-[1px] bg-slate-800"></span>
              <Link 
                to="/patient/auth" 
                className="text-xs sm:text-sm font-medium text-slate-300 hover:text-teal-400 transition-colors"
              >
                Patient Portal
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
