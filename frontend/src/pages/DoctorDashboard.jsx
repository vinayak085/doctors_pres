import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Award, UserCheck, ShieldCheck, ClipboardCheck, Phone, Mail, FileEdit, CheckCircle2, Clock, Eye, AlertCircle, FileDown } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Selected consultation for viewing details
  const [selectedConsult, setSelectedConsult] = useState(null);

  // Modal State for Writing/Editing Prescription
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [prescriptionConsult, setPrescriptionConsult] = useState(null); // The consultation we are writing for
  const [careToBeTaken, setCareToBeTaken] = useState('');
  const [medicines, setMedicines] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingPrescriptionId, setEditingPrescriptionId] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');

  const fetchConsultations = async () => {
    try {
      const res = await axios.get('https://doctors-pres.onrender.com/api/consultations/doctor');
      setConsultations(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch consultations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const getProfilePicUrl = (path) => {
    if (!path) return null;
    return `https://doctors-pres.onrender.com${path}`;
  };

  // Open modal to Write a new prescription
  const handleOpenWritePrescription = (consult) => {
    setPrescriptionConsult(consult);
    setCareToBeTaken('');
    setMedicines('');
    setIsEditing(false);
    setEditingPrescriptionId(null);
    setModalError('');
    setShowPrescriptionModal(true);
  };

  // Open modal to Edit existing prescription
  const handleOpenEditPrescription = async (consult) => {
    setModalLoading(true);
    setModalError('');
    try {
      const res = await axios.get(`https://doctors-pres.onrender.com/api/prescriptions/consultation/${consult._id}`);
      if (res.data) {
        setPrescriptionConsult(consult);
        setCareToBeTaken(res.data.careToBeTaken);
        setMedicines(res.data.medicines);
        setIsEditing(true);
        setEditingPrescriptionId(res.data._id);
        setShowPrescriptionModal(true);
      }
    } catch (err) {
      console.error(err);
      alert('Could not fetch prescription details for editing.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleOpenPDF = async (consultId) => {
    try {
      const res = await axios.get(`https://doctors-pres.onrender.com/api/prescriptions/consultation/${consultId}`);
      if (res.data && res.data.pdfUrl) {
        window.open(`https://doctors-pres.onrender.com${res.data.pdfUrl}`, '_blank');
      }
    } catch (err) {
      console.error(err);
      alert('Prescription PDF not found.');
    }
  };

  const handleSubmitPrescription = async (e) => {
    e.preventDefault();
    setModalError('');

    if (!careToBeTaken.trim()) {
      setModalError('Care to be taken is mandatory.');
      return;
    }

    setModalLoading(true);

    try {
      if (isEditing) {
        // Edit existing
        await axios.put(`https://doctors-pres.onrender.com/api/prescriptions/${editingPrescriptionId}`, {
          careToBeTaken,
          medicines
        });
        alert('Prescription updated and PDF regenerated successfully!');
      } else {
        // Create new
        await axios.post('https://doctors-pres.onrender.com/api/prescriptions', {
          consultationId: prescriptionConsult._id,
          careToBeTaken,
          medicines
        });
        alert('Prescription sent and PDF generated successfully!');
      }
      setShowPrescriptionModal(false);
      fetchConsultations(); // refresh list to show updated status
    } catch (err) {
      console.error(err);
      setModalError(err.response?.data?.message || 'Failed to submit prescription.');
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Dashboard Banner */}
        <div className="border-b border-slate-900 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-teal-200 to-cyan-300 bg-clip-text text-transparent">
              Doctor Console
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Manage incoming consults, check surgery history, and write digital prescriptions.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* LEFT PANEL: Doctor Information Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="backdrop-blur-md bg-slate-900/40 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl"></div>
              
              <h2 className="text-lg font-bold text-slate-100 mb-5 flex items-center gap-2 border-b border-slate-800 pb-3">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
                Dr. Profile
              </h2>

              <div className="flex flex-col items-center text-center mb-6">
                {getProfilePicUrl(user?.profilePic) ? (
                  <img 
                    src={getProfilePicUrl(user.profilePic)} 
                    alt={user.name} 
                    className="w-24 h-24 rounded-2xl object-cover ring-4 ring-cyan-500/30 mb-3 shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-3xl font-bold mb-3 ring-4 ring-cyan-500/10">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="text-base font-bold text-slate-200">Dr. {user?.name}</div>
                <div className="text-xs text-slate-400 font-semibold capitalize mt-0.5">{user?.specialty}</div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-800/40">
                  <span className="text-slate-400 font-medium flex items-center gap-1"><Award className="h-3.5 w-3.5" /> Experience:</span>
                  <span className="text-slate-200 font-semibold">{user?.experience} years</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/40">
                  <span className="text-slate-400 font-medium flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> Email:</span>
                  <span className="text-slate-200 font-semibold truncate max-w-[150px]">{user?.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/40">
                  <span className="text-slate-400 font-medium flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> Phone:</span>
                  <span className="text-slate-200 font-semibold">{user?.phone}</span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT PANEL: Incoming Patient Consultations Grid */}
          <div className="lg:col-span-3 space-y-6">
            
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-cyan-400" />
              Patient Consultations List
            </h2>

            {loading ? (
              <div className="flex justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-cyan-500 border-t-transparent"></div>
              </div>
            ) : consultations.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {consultations.map((consult) => (
                  <div 
                    key={consult._id}
                    className="backdrop-blur-md bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between hover:border-slate-800 transition-all duration-300 shadow-md group"
                  >
                    
                    {/* Patient Summary Header */}
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        {getProfilePicUrl(consult.patientId?.profilePic) ? (
                          <img 
                            src={getProfilePicUrl(consult.patientId.profilePic)} 
                            alt={consult.patientId?.name} 
                            className="w-14 h-14 rounded-xl object-cover ring-2 ring-cyan-500/20"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold text-lg">
                            {consult.patientId?.name?.charAt(0).toUpperCase() || 'P'}
                          </div>
                        )}
                        <div>
                          <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                            {consult.patientId?.name || 'Patient'}
                          </h3>
                          <div className="text-xs text-slate-400 mt-0.5">
                            Age: {consult.patientId?.age} years | {consult.patientId?.phone}
                          </div>
                          
                          {/* Date submitted */}
                          <div className="text-[10px] text-slate-500 mt-1">
                            Submitted: {new Date(consult.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      {/* Illness History Snapshot */}
                      <div className="bg-slate-950/65 border border-slate-900 p-3 rounded-xl space-y-1.5">
                        <div className="text-xs text-slate-400 font-medium">Illness History:</div>
                        <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                          {consult.illnessHistory}
                        </p>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-5 border-t border-slate-800/60 pt-4 flex items-center justify-between gap-3">
                      
                      {/* Status and Details view */}
                      <div className="flex items-center gap-2">
                        {consult.status === 'Completed' ? (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Completed
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg animate-pulse">
                            <Clock className="h-3.5 w-3.5" />
                            Pending Review
                          </span>
                        )}
                        <button
                          onClick={() => setSelectedConsult(consult)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700/60 text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
                          title="View Full Consultation Data"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Write / Edit Actions */}
                      <div className="flex items-center gap-2">
                        {consult.status === 'Pending' ? (
                          <button
                            onClick={() => handleOpenWritePrescription(consult)}
                            className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold rounded-lg cursor-pointer transition-colors shadow shadow-cyan-500/10 flex items-center gap-1"
                          >
                            <FileEdit className="h-3.5 w-3.5" />
                            Prescribe
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => handleOpenPDF(consult._id)}
                              className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500 hover:text-slate-950 transition-colors cursor-pointer"
                              title="Download PDF"
                            >
                              <FileDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleOpenEditPrescription(consult)}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold rounded-lg cursor-pointer transition-colors flex items-center gap-1"
                            >
                              <FileEdit className="h-3.5 w-3.5" />
                              Edit
                            </button>
                          </>
                        )}
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-sm italic bg-slate-900/10 border border-slate-900 rounded-3xl">
                No consultations found in your portal queue.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* MODAL 1: Full Consultation details */}
      {selectedConsult && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto animate-fadeIn relative">
            <h2 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-3 flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-cyan-400" />
              Full Consultation Record
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-4">
                <h3 className="font-bold text-teal-400 border-b border-slate-800/60 pb-1">Patient Info</h3>
                <div>
                  <div className="text-xs text-slate-500">Full Name</div>
                  <div className="text-slate-200 font-semibold">{selectedConsult.patientId?.name}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Age & contact</div>
                  <div className="text-slate-200 font-semibold">{selectedConsult.patientId?.age} years old | {selectedConsult.patientId?.phone}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Declared Illness Panel</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedConsult.patientId?.historyIllness?.length > 0 ? (
                      selectedConsult.patientId.historyIllness.map((ill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-semibold rounded uppercase border border-slate-700">{ill}</span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">None</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-teal-400 border-b border-slate-800/60 pb-1">Payment Verification</h3>
                <div>
                  <div className="text-xs text-slate-500">Transaction Reference ID</div>
                  <div className="text-slate-200 font-mono font-bold bg-slate-950 p-2 rounded-lg border border-slate-800 text-xs mt-1">
                    {selectedConsult.transactionId}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Submission Date</div>
                  <div className="text-slate-200 font-semibold">{new Date(selectedConsult.createdAt).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-800/80 pt-4">
              <h3 className="font-bold text-teal-400 border-b border-slate-800/60 pb-1">Submitted Forms Information</h3>
              
              <div className="space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 text-sm">
                <div className="text-xs font-semibold text-slate-400">Step 1: Current Illness History</div>
                <p className="text-slate-200 leading-relaxed">{selectedConsult.illnessHistory}</p>
              </div>

              <div className="space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 text-sm">
                <div className="text-xs font-semibold text-slate-400">Step 1: Surgical History (Time Span)</div>
                <p className="text-slate-200 leading-relaxed">{selectedConsult.recentSurgery}</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 text-xs">
                  <div className="font-semibold text-slate-400 mb-0.5">Step 2: Diabetes Status</div>
                  <div className="text-slate-200 font-bold">{selectedConsult.familyDiabetes}</div>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 text-xs">
                  <div className="font-semibold text-slate-400 mb-0.5">Step 2: Allergies</div>
                  <div className="text-slate-200 font-semibold">{selectedConsult.familyAllergies || 'None'}</div>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 text-xs">
                  <div className="font-semibold text-slate-400 mb-0.5">Step 2: Other Notes</div>
                  <div className="text-slate-200 font-semibold">{selectedConsult.familyOthers || 'None'}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setSelectedConsult(null)}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 cursor-pointer transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Write / Edit Prescription Form */}
      {showPrescriptionModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn relative">
            
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <FileEdit className="h-5 w-5 text-cyan-400" />
                {isEditing ? 'Modify Prescription' : 'Write Prescription Form'}
              </h2>
              {prescriptionConsult && (
                <p className="text-xs text-slate-400 mt-1">
                  Issuing Rx to <strong className="text-cyan-400">{prescriptionConsult.patientId?.name}</strong>
                </p>
              )}
            </div>

            {modalError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400 flex items-center gap-1.5 font-medium">
                <AlertCircle className="h-4 w-4" />
                {modalError}
              </div>
            )}

            <form onSubmit={handleSubmitPrescription} className="space-y-4">
              
              {/* Care to be taken (MANDATORY) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  Care to be taken <span className="text-rose-500 font-bold">* (Mandatory)</span>
                </label>
                <textarea
                  placeholder="State dietary restrictions, sleeping advice, activities limits, etc..."
                  required
                  rows={4}
                  value={careToBeTaken}
                  onChange={(e) => setCareToBeTaken(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>

              {/* Medicines (Text Area) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Medicines (Dosage & Frequency)</label>
                <textarea
                  placeholder="e.g. Paracetamol 500mg - Twice a day after meals, Amoxicillin 250mg - Three times a day for 5 days..."
                  rows={4}
                  value={medicines}
                  onChange={(e) => setMedicines(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500/50 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none placeholder-slate-500 transition-colors resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowPrescriptionModal(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={modalLoading}
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-400 to-teal-500 hover:from-cyan-500 hover:to-teal-600 text-slate-950 text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/10"
                >
                  {modalLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-slate-950 border-t-transparent"></div>
                  ) : (
                    <>
                      {isEditing ? 'Update & Send' : 'Submit & Send'}
                      <CheckCircle2 className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default DoctorDashboard;
