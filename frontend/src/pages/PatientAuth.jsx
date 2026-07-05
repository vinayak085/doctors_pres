import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { KeyRound, Mail, User, Phone, FileImage, ShieldCheck, Heart, FileText, ClipboardList } from 'lucide-react';

const PatientAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [historySurgery, setHistorySurgery] = useState('');
  const [historyIllness, setHistoryIllness] = useState('');
  const [profilePic, setProfilePic] = useState(null);

  const handleFileChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        if (!email || !password) {
          throw new Error('Please fill in all fields');
        }
        await login(email, password, 'patient');
      } else {
        if (!name || !email || !phone || !age || !password) {
          throw new Error('Please fill in all required fields');
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('age', age);
        formData.append('password', password);
        formData.append('historySurgery', historySurgery || 'None');
        formData.append('historyIllness', historyIllness || ''); // backend splits it by comma
        if (profilePic) {
          formData.append('profilePic', profilePic);
        }

        await register(formData, 'patient');
      }
      navigate('/patient/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md backdrop-blur-lg bg-slate-900/60 border border-slate-800 rounded-3xl shadow-2xl p-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20 mb-4">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100">Patient Portal</h2>
          <p className="text-xs text-slate-400 mt-1.5">
            {isLogin ? 'Sign in to access your consultations and prescriptions' : 'Sign up to register a new health profile'}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 p-1.5 bg-slate-950/80 rounded-2xl border border-slate-800/80 mb-6">
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`py-2 text-xs font-semibold rounded-xl transition-all ${
              isLogin ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`py-2 text-xs font-semibold rounded-xl transition-all ${
              !isLogin ? 'bg-teal-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Errors */}
        {error && (
          <div className="mb-4 p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400 text-center font-medium animate-shake">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {!isLogin && (
            <>
              {/* Full Name */}
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

              {/* Age */}
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="number"
                  placeholder="Age (Years)"
                  required
                  min="0"
                  max="150"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="tel"
                  placeholder="Phone Number (Unique)"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

              {/* Surgical History */}
              <div className="relative">
                <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <textarea
                  placeholder="History of Surgery (e.g. Appendectomy, None)"
                  value={historySurgery}
                  rows={2}
                  onChange={(e) => setHistorySurgery(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>

              {/* Illness History (comma separated) */}
              <div className="relative">
                <ClipboardList className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <textarea
                  placeholder="History of Illnesses (separated by commas, e.g. Asthma, Diabetes, Flu)"
                  value={historyIllness}
                  rows={2}
                  onChange={(e) => setHistoryIllness(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>

              {/* Profile Image upload */}
              <div className="relative">
                <div className="flex items-center justify-between border border-slate-800 rounded-xl py-2.5 px-3 bg-slate-950/60">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <FileImage className="h-4 w-4 text-slate-500" />
                    {profilePic ? profilePic.name.substring(0, 20) : 'Profile Image'}
                  </span>
                  <label className="bg-slate-800 hover:bg-slate-700 text-teal-400 text-xs px-2.5 py-1 rounded-lg border border-slate-700 cursor-pointer transition-colors font-medium">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-500 hover:to-emerald-600 text-slate-950 text-sm font-bold rounded-xl shadow-lg shadow-teal-500/10 cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-1.5"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-slate-950 border-t-transparent"></div>
            ) : isLogin ? (
              'Access Account'
            ) : (
              'Create Patient Account'
            )}
          </button>

        </form>

      </div>
    </div>
  );
};

export default PatientAuth;
