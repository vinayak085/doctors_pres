import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Stethoscope, QrCode, CreditCard, HeartPulse } from 'lucide-react';

const ConsultationForm = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [illnessHistory, setIllnessHistory] = useState('');
  const [recentSurgery, setRecentSurgery] = useState('');
  const [familyDiabetes, setFamilyDiabetes] = useState('Non-Diabetics');
  const [familyAllergies, setFamilyAllergies] = useState('');
  const [familyOthers, setFamilyOthers] = useState('');
  const [transactionId, setTransactionId] = useState('');

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`https://doctors-pres.onrender.com/api/doctors/${doctorId}`);
        setDoctor(res.data);
      } catch (err) {
        console.error('Error fetching doctor details:', err);
        setError('Failed to load doctor profile.');
      }
    };
    fetchDoctor();
  }, [doctorId]);

  const handleNextStep = () => {
    setError('');
    if (step === 1) {
      if (!illnessHistory.trim()) {
        setError('Current illness history is required.');
        return;
      }
      if (!recentSurgery.trim()) {
        setError('Surgery history (or "None") is required.');
        return;
      }
    }
    if (step === 2) {
      if (!familyDiabetes) {
        setError('Please select family Diabetes status.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!transactionId.trim()) {
      setError('Payment transaction ID is required.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        doctorId,
        illnessHistory,
        recentSurgery,
        familyDiabetes,
        familyAllergies,
        familyOthers,
        transactionId
      };

      await axios.post('https://doctors-pres.onrender.com/api/consultations', payload);
      alert('Consultation request submitted successfully!');
      navigate('/patient/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to submit consultation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-8 flex flex-col justify-center items-center">
      <div className="w-full max-w-xl backdrop-blur-md bg-slate-900/40 border border-slate-800 rounded-3xl p-6 sm:p-8 relative shadow-2xl space-y-8">
        
        {/* Header / Doctor Banner */}
        <div className="flex items-center gap-4 pb-5 border-b border-slate-800">
          <button 
            onClick={() => navigate('/patient/dashboard')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          
          <div>
            <h1 className="text-lg font-bold text-slate-100">Consultation Request</h1>
            {doctor && (
              <p className="text-xs text-slate-400">
                Booking session with <strong className="text-teal-400">Dr. {doctor.name}</strong> ({doctor.specialty})
              </p>
            )}
          </div>
        </div>

        {/* Step Indicator Panel */}
        <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
          <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${step >= 1 ? 'text-teal-400 bg-teal-500/10' : 'text-slate-500'}`}>
            <HeartPulse className="h-3.5 w-3.5" />
            1. Illness
          </div>
          <div className="h-0.5 w-8 bg-slate-800"></div>
          <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${step >= 2 ? 'text-teal-400 bg-teal-500/10' : 'text-slate-500'}`}>
            <Stethoscope className="h-3.5 w-3.5" />
            2. Family
          </div>
          <div className="h-0.5 w-8 bg-slate-800"></div>
          <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${step >= 3 ? 'text-teal-400 bg-teal-500/10' : 'text-slate-500'}`}>
            <CreditCard className="h-3.5 w-3.5" />
            3. Payment
          </div>
        </div>

        {/* Errors display */}
        {error && (
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400 text-center font-medium animate-shake">
            {error}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* STEP 1: Illness and Surgeries */}
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Current Illness History</label>
                <textarea
                  placeholder="Describe your current illnesses, symptoms, or concerns in detail..."
                  required
                  rows={4}
                  value={illnessHistory}
                  onChange={(e) => setIllnessHistory(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Recent Surgery (mention time span)</label>
                <textarea
                  placeholder="e.g. Gallbladder removal (6 months ago), Appendectomy (2 years ago), None"
                  required
                  rows={2}
                  value={recentSurgery}
                  onChange={(e) => setRecentSurgery(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Family History */}
          {step === 2 && (
            <div className="space-y-5 animate-fadeIn">
              
              {/* Diabetes Radio Buttons */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 block">Family History of Diabetes</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-800 cursor-pointer transition-all ${familyDiabetes === 'Diabetics' ? 'bg-teal-500/10 border-teal-500/50 text-teal-300 font-semibold' : 'bg-slate-950/30 text-slate-400 hover:border-slate-700'}`}>
                    <input
                      type="radio"
                      name="familyDiabetes"
                      value="Diabetics"
                      checked={familyDiabetes === 'Diabetics'}
                      onChange={(e) => setFamilyDiabetes(e.target.value)}
                      className="hidden"
                    />
                    Diabetics
                  </label>
                  <label className={`flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-800 cursor-pointer transition-all ${familyDiabetes === 'Non-Diabetics' ? 'bg-teal-500/10 border-teal-500/50 text-teal-300 font-semibold' : 'bg-slate-950/30 text-slate-400 hover:border-slate-700'}`}>
                    <input
                      type="radio"
                      name="familyDiabetes"
                      value="Non-Diabetics"
                      checked={familyDiabetes === 'Non-Diabetics'}
                      onChange={(e) => setFamilyDiabetes(e.target.value)}
                      className="hidden"
                    />
                    Non-Diabetics
                  </label>
                </div>
              </div>

              {/* Allergies Text Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Any Allergies</label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin, Pollen, Peanuts, None"
                  value={familyAllergies}
                  onChange={(e) => setFamilyAllergies(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

              {/* Others Text Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Others (Any other family conditions)</label>
                <input
                  type="text"
                  placeholder="e.g. Hypertension history, none"
                  value={familyOthers}
                  onChange={(e) => setFamilyOthers(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

            </div>
          )}

          {/* STEP 3: Payment Section */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn flex flex-col items-center">
              
              {/* Payment Details */}
              <div className="text-center space-y-1">
                <h3 className="text-sm font-bold text-slate-200">Consultation Session Fee</h3>
                <p className="text-2xl font-extrabold text-teal-400">$30.00</p>
                <p className="text-[10px] text-slate-500">Scan QR code using your bank application to verify session credentials</p>
              </div>

              {/* Mock QR Code Display */}
              <div className="p-4 bg-white rounded-3xl border border-slate-200 shadow-xl flex items-center justify-center scale-95 hover:scale-100 transition-transform duration-300">
                <div className="w-40 h-40 bg-teal-900/5 border border-teal-500/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                  {/* Styled QR Code Box */}
                  <QrCode className="h-32 w-32 text-slate-950" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-teal-500/10 to-transparent pointer-events-none"></div>
                </div>
              </div>

              {/* Transaction ID Input */}
              <div className="space-y-1.5 w-full">
                <label className="text-xs font-semibold text-slate-400">Transaction ID (Reference No.)</label>
                <input
                  type="text"
                  placeholder="Enter the transaction ID reference number..."
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors"
                />
              </div>

            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex gap-4 pt-4 border-t border-slate-800/80">
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 cursor-pointer transition-colors flex items-center justify-center gap-1"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1 shadow-md shadow-teal-500/10"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-500 hover:to-emerald-600 text-slate-950 text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-teal-500/15"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4.5 w-4.5 border-2 border-slate-950 border-t-transparent"></div>
                ) : (
                  <>
                    Submit Details
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

        </form>

      </div>
    </div>
  );
};

export default ConsultationForm;
