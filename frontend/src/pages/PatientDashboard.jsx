import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Award, Eye, ClipboardList, Stethoscope, Clock, CheckCircle, FileDown, Search } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [loadingConsults, setLoadingConsults] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get('https://doctors-pres.onrender.com/api/doctors');
        setDoctors(res.data);
      } catch (err) {
        console.error('Error fetching doctors:', err);
      } finally {
        setLoadingDocs(false);
      }
    };

    const fetchConsultations = async () => {
      try {
        const res = await axios.get('https://doctors-pres.onrender.com/api/consultations/patient');
        setConsultations(res.data);
      } catch (err) {
        console.error('Error fetching consultations:', err);
      } finally {
        setLoadingConsults(false);
      }
    };

    fetchDoctors();
    fetchConsultations();
  }, []);

  const handleDownloadPrescription = async (consultationId) => {
    setDownloadingId(consultationId);
    try {
      const res = await axios.get(`https://doctors-pres.onrender.com/api/prescriptions/consultation/${consultationId}`);
      if (res.data && res.data.pdfUrl) {
        // Open PDF in new tab
        window.open(`https://doctors-pres.onrender.com${res.data.pdfUrl}`, '_blank');
      } else {
        alert('Prescription document not ready yet.');
      }
    } catch (err) {
      console.error('Error loading prescription:', err);
      alert('Could not retrieve the prescription PDF.');
    } finally {
      setDownloadingId(null);
    }
  };

  const getProfilePicUrl = (path) => {
    if (!path) return null;
    return `https://doctors-pres.onrender.com${path}`;
  };

  const filteredDoctors = doctors.filter((doc) => {
    const query = searchQuery.toLowerCase();
    return doc.name.toLowerCase().includes(query) || doc.specialty.toLowerCase().includes(query);
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-teal-200 to-cyan-300 bg-clip-text text-transparent">
              Welcome, {user?.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Browse available specialists or view your electronic consultation logs.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT PANEL: Patient Medical Profile */}
          <div className="lg:col-span-1 space-y-6">
            <div className="backdrop-blur-md bg-slate-900/40 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-xl"></div>
              
              <h2 className="text-lg font-bold text-slate-100 mb-5 flex items-center gap-2 border-b border-slate-800 pb-3">
                <ClipboardList className="h-5 w-5 text-teal-400" />
                Medical Profile
              </h2>

              <div className="flex flex-col items-center text-center mb-6">
                {getProfilePicUrl(user?.profilePic) ? (
                  <img 
                    src={getProfilePicUrl(user.profilePic)} 
                    alt={user.name} 
                    className="w-24 h-24 rounded-2xl object-cover ring-4 ring-teal-500/30 mb-3 shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 text-3xl font-bold mb-3 ring-4 ring-teal-500/10">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="text-base font-bold text-slate-200">{user?.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{user?.email}</div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-800/40">
                  <span className="text-slate-400 font-medium">Age:</span>
                  <span className="text-slate-200 font-semibold">{user?.age} years</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/40">
                  <span className="text-slate-400 font-medium">Phone:</span>
                  <span className="text-slate-200 font-semibold">{user?.phone}</span>
                </div>
                <div className="py-2 border-b border-slate-800/40">
                  <div className="text-slate-400 font-medium mb-1">History of Surgery:</div>
                  <p className="text-slate-200 font-semibold bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60 leading-relaxed text-xs">
                    {user?.historySurgery || 'None'}
                  </p>
                </div>

                {/* Illness History Panel */}
                <div className="py-2">
                  <div className="text-slate-400 font-medium mb-2">History of Illnesses:</div>
                  <div className="flex flex-wrap gap-1.5 p-3 bg-slate-950/50 border border-slate-800/60 rounded-xl">
                    {user?.historyIllness && user.historyIllness.length > 0 ? (
                      user.historyIllness.map((ill, index) => (
                        <span 
                          key={index}
                          className="px-2.5 py-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-lg text-xs font-semibold uppercase tracking-wider"
                        >
                          {ill}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-500 text-xs italic">No declared illness history.</span>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT PANELS: Doctors & Consults */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Doctors Section */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-teal-400" />
                  Find a Doctor Specialist
                </h2>
                
                {/* Search box */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search specialty or name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 bg-slate-900 border border-slate-800 focus:border-teal-500/40 rounded-xl py-1.5 pl-9 pr-4 text-xs text-slate-200 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {loadingDocs ? (
                <div className="flex justify-center p-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-teal-500 border-t-transparent"></div>
                </div>
              ) : filteredDoctors.length > 0 ? (
                /* Doctor Cards Grid */
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredDoctors.map((doc) => (
                    <div 
                      key={doc._id}
                      className="backdrop-blur-md bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between hover:border-teal-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/5 group"
                    >
                      <div className="flex gap-4">
                        {getProfilePicUrl(doc.profilePic) ? (
                          <img 
                            src={getProfilePicUrl(doc.profilePic)} 
                            alt={doc.name} 
                            className="w-16 h-16 rounded-xl object-cover ring-2 ring-teal-500/20 shadow-md"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-teal-500/5 border border-teal-500/10 flex items-center justify-center text-teal-400 font-bold text-xl ring-2 ring-teal-500/10">
                            {doc.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <h3 className="text-sm font-bold text-slate-100 group-hover:text-teal-400 transition-colors">
                            Dr. {doc.name}
                          </h3>
                          <div className="text-xs text-slate-400 mt-1 font-semibold capitalize">{doc.specialty}</div>
                          <div className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
                            <Award className="h-3.5 w-3.5 text-teal-500/70" />
                            {doc.experience} years experience
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => navigate(`/patient/consult/${doc._id}`)}
                        className="w-full mt-4 py-2 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 hover:from-teal-500 hover:to-cyan-500 border border-teal-500/20 hover:border-teal-500/40 text-teal-400 hover:text-slate-950 font-bold text-xs rounded-xl cursor-pointer transition-all duration-300 shadow-sm"
                      >
                        Consult Specialty
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-sm italic">
                  No medical specialists found matching your search.
                </div>
              )}
            </div>

            {/* Consultations History Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Clock className="h-5 w-5 text-teal-400" />
                My Consultations Log
              </h2>

              {loadingConsults ? (
                <div className="flex justify-center p-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-teal-500 border-t-transparent"></div>
                </div>
              ) : consultations.length > 0 ? (
                <div className="space-y-4">
                  {consultations.map((consult) => (
                    <div 
                      key={consult._id}
                      className="backdrop-blur-md bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-800 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-200">
                            Dr. {consult.doctorId?.name || 'Practitioner'}
                          </span>
                          <span className="text-xs text-slate-500 capitalize">
                            ({consult.doctorId?.specialty || 'General'})
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex flex-wrap gap-x-4 gap-y-1 pt-1">
                          <span><strong className="text-slate-500">Illness:</strong> {consult.illnessHistory}</span>
                          <span><strong className="text-slate-500">Txn ID:</strong> {consult.transactionId}</span>
                          <span><strong className="text-slate-500">Submitted:</strong> {new Date(consult.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-start md:self-auto">
                        {/* Status chip */}
                        {consult.status === 'Completed' ? (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                            <CheckCircle className="h-3.5 w-3.5" />
                            Prescribed
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold animate-pulse">
                            <Clock className="h-3.5 w-3.5" />
                            Pending Review
                          </div>
                        )}

                        {/* PDF Download Button */}
                        {consult.status === 'Completed' && (
                          <button
                            onClick={() => handleDownloadPrescription(consult._id)}
                            disabled={downloadingId === consult._id}
                            className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500 hover:text-slate-950 transition-all duration-300 cursor-pointer flex items-center justify-center"
                            title="Download PDF Prescription"
                          >
                            {downloadingId === consult._id ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-slate-950 border-t-transparent"></div>
                            ) : (
                              <FileDown className="h-4 w-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 text-sm italic bg-slate-900/10 border border-slate-900 rounded-2xl">
                  You have not submitted any consultations yet.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default PatientDashboard;
