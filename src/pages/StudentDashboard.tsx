import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Sparkles, 
  FileText, 
  User as UserIcon, 
  Mail, 
  FileCheck, 
  Calendar, 
  Award, 
  Compass, 
  ChevronRight, 
  MapPin, 
  AlertCircle,
  Building,
  DollarSign
} from 'lucide-react';
import { User, Application, DEPARTMENTS } from '../types';

interface StudentDashboardProps {
  user: User | null;
  token: string | null;
}

export default function StudentDashboard({ user, token }: StudentDashboardProps) {
  const navigate = useNavigate();
  const [app, setApp] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      if (!token) return;
      try {
        const response = await fetch('/api/admission/status', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setApp(data);
        }
      } catch (err) {
        console.error('Error fetching student application:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [token]);

  // Find course fee dynamically from DEPARTMENTS list
  const getCourseFee = (courseName: string) => {
    for (const dept of DEPARTMENTS) {
      const courseObj = dept.courses.find(c => c.name === courseName);
      if (courseObj) {
        return courseObj.fee;
      }
    }
    return null;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-full uppercase">
            <CheckCircle className="w-3.5 h-3.5" />
            Approved / Offered Admission
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-full uppercase">
            <XCircle className="w-3.5 h-3.5" />
            Decision Released
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold rounded-full uppercase">
            <Clock className="w-3.5 h-3.5" />
            Board Review Pending
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />
          <span className="text-slate-500 font-mono text-xs">Loading Dashboard...</span>
        </div>
      </div>
    );
  }

  const courseFee = app ? getCourseFee(app.course) : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 relative bg-slate-50 min-h-[calc(100vh-140px)]">
      {/* Header and Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-slate-200 pb-6 relative z-10">
        <div>
          <h1 className="font-sans font-extrabold text-3xl tracking-tight text-slate-900">
            Welcome back, {user?.fullName.split(' ')[0]}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Student Portal • Candidate System ID: {user?.id}
          </p>
        </div>
        <div>
          {app && (
            <div className="text-xs text-slate-500 font-mono text-right hidden md:block">
              Applied on {formatDate(app.appliedAt)}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {!app ? (
        // Empty State: No Application Submitted Yet
        <div className="university-card rounded-2xl p-10 text-center bg-white border border-slate-200 shadow-md">
          <div className="inline-flex p-4 bg-blue-50 rounded-2xl text-blue-700 border border-blue-100 mb-6">
            <Compass className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Begin Your Academic Journey</h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
            You have not submitted an admission application for the upcoming academic cycle. Secure your seat in your chosen department today.
          </p>
          <div className="flex justify-center">
            <Link
              to="/apply"
              className="flex items-center gap-2 py-3 px-8 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl transition-all duration-200 shadow-md"
            >
              Start Admission Application
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        // Active Application Display
        <div className="space-y-8 relative z-10">
          {/* Status Alert Banner */}
          {app.status === 'Approved' && (
            <div className="p-6 bg-white border border-emerald-200 rounded-2xl shadow-md flex flex-col md:flex-row gap-5 items-start">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100">
                <Award className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Congratulations! Admission Approved</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The Board of Governors has evaluated your outstanding credentials and officially offered you admission to the <strong className="text-blue-700">{app.course}</strong> program under the <strong className="text-slate-900">{app.department}</strong> department. Your cumulative GPA of <strong className="text-emerald-700">{app.gpa.toFixed(2)}</strong> satisfies all pre-requisites.
                </p>
                <div className="pt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-emerald-600" /> ASU Main Campus (Building A)</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-emerald-600" /> Orientation: Sept 1, 2026</span>
                </div>
              </div>
            </div>
          )}

          {app.status === 'Rejected' && (
            <div className="p-6 bg-white border border-rose-200 rounded-2xl shadow-md flex flex-col md:flex-row gap-5 items-start">
              <div className="p-3 bg-rose-50 rounded-xl text-rose-700 border border-rose-100">
                <XCircle className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Admissions Committee Decision Release</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The Admissions Committee has finalized reviews for this cycle. Regrettably, due to extremely competitive seats, we are unable to offer you admission to the <strong className="text-rose-700">{app.course}</strong> program at this time. We encourage you to strengthen your dossier and apply for future terms.
                </p>
              </div>
            </div>
          )}

          {app.status === 'Pending' && (
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-md flex flex-col md:flex-row gap-5 items-start">
              <div className="p-3 bg-amber-50 rounded-xl text-amber-700 border border-amber-100">
                <Clock className="w-8 h-8" />
              </div>
              <div className="space-y-2 w-full">
                <h2 className="text-xl font-bold text-slate-900">Application Under Review</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Your academic file has been compiled and is currently being evaluated by the board. Please ensure your contact channels are active. Decisions are typically released within 5 to 7 operational cycles.
                </p>
                {/* Progression Track */}
                <div className="pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>Processing Stage</span>
                    <span className="text-amber-700 font-bold font-mono">Step 3 of 4</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="h-1.5 bg-blue-700 rounded" />
                    <div className="h-1.5 bg-blue-700 rounded" />
                    <div className="h-1.5 bg-amber-500 rounded animate-pulse" />
                    <div className="h-1.5 bg-slate-200 rounded" />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-bold font-mono">
                    <span>Received</span>
                    <span>Verified</span>
                    <span className="text-amber-700">Board Review</span>
                    <span>Decision</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Dossier Specifications Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Academic Specifications */}
            <div className="university-card rounded-xl p-6 bg-white md:col-span-2 space-y-5">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">
                Academic Dossier Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                <div>
                  <span className="block text-xs text-slate-400 mb-1">Academic Department</span>
                  <div className="text-slate-900 font-semibold text-sm flex items-center gap-2">
                    <Building className="w-4 h-4 text-blue-700" />
                    {app.department || "General Academy"}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 mb-1">Target Curriculum</span>
                  <div className="text-slate-900 font-semibold text-sm flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-700" />
                    {app.course}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 mb-1">Reported GPA</span>
                  <div className="text-slate-900 font-mono font-bold text-base flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-700" />
                    {app.gpa.toFixed(2)} / 4.00
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 mb-1">Annual Tuition Fee</span>
                  <div className="text-slate-900 font-semibold text-sm flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-blue-700" />
                    {courseFee ? `$${courseFee.toLocaleString()}` : 'N/A'}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 mb-1">Board Assessment Status</span>
                  <div className="mt-1">{getStatusBadge(app.status)}</div>
                </div>

                <div>
                  <span className="block text-xs text-slate-400 mb-1">System Application ID</span>
                  <div className="text-slate-700 font-mono text-[11px] mt-1 bg-slate-50 border border-slate-200 px-2 py-1 rounded inline-block">
                    {app._id}
                  </div>
                </div>
              </div>
            </div>

            {/* Submitted Documents Checklist */}
            <div className="university-card rounded-xl p-6 bg-white space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2 text-left">
                Secure Attachments
              </h3>
              
              <div className="space-y-3">
                {app.documents && app.documents.map((doc, idx) => (
                  <div 
                    key={idx} 
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-2.5 text-xs text-slate-700 font-mono hover:bg-slate-100 transition-colors"
                  >
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <span className="truncate">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
