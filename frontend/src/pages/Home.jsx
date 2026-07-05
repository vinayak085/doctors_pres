import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCheck, ShieldAlert, Award, ArrowRight, HeartPulse } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col justify-between">
      
      {/* Background blobs for premium glassmorphism feel */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow flex flex-col items-center justify-center relative z-10">
        
        {/* Title / Hero Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
            <HeartPulse className="h-4 w-4" />
            Empowering Healthcare Electronically
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Instant Consultations &{' '}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Digital Prescriptions
            </span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            A secure, modern portal connecting certified medical specialists with patients. Get advice, submit consultation history, make payments, and access detailed prescriptions instantly in PDF.
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
          
          {/* Patient Card */}
          <div 
            onClick={() => navigate('/patient/auth')}
            className="group relative backdrop-blur-md bg-slate-900/50 border border-slate-800 hover:border-teal-500/40 p-8 rounded-3xl cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/5 hover:-translate-y-1 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-all"></div>
            
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500/20 to-teal-400/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-all duration-300">
                <UserCheck className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-slate-100 group-hover:text-teal-300 transition-colors">
                Patient Portal
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Sign up to view certified doctors, submit illness logs, make secure transactions, and receive instant downloadable PDF prescriptions.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-teal-400 group-hover:text-teal-300">
              Access Patient Services
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Doctor Card */}
          <div 
            onClick={() => navigate('/doctor/auth')}
            className="group relative backdrop-blur-md bg-slate-900/50 border border-slate-800 hover:border-cyan-500/40 p-8 rounded-3xl cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/5 hover:-translate-y-1 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all"></div>

            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-cyan-400/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-all duration-300">
                <Award className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-slate-100 group-hover:text-cyan-300 transition-colors">
                Doctor Portal
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Log in to verify your specialty, review consultations submitted by patients, write digital prescriptions, and compile professional PDF documents.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
              Access Doctor Dashboard
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>

        {/* Feature Highlights */}
        <div className="mt-20 border-t border-slate-900 pt-10 w-full grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl text-center">
          <div>
            <div className="text-2xl font-extrabold text-teal-400">100%</div>
            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Digital & Secure</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-cyan-400">Instant</div>
            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">PDF Downloads</div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-extrabold text-emerald-400">Secure</div>
            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Transaction Tracking</div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-slate-900 py-6 text-center text-xs text-slate-600">
        © 2026 CareFlow Online Prescription System. All rights reserved.
      </div>

    </div>
  );
};

export default Home;
