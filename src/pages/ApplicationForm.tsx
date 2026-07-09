import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, FileText, User as UserIcon, Mail, GraduationCap, Percent, AlertCircle, CheckCircle, ArrowRight, Building } from 'lucide-react';
import { User, DEPARTMENTS, Course } from '../types';

interface ApplicationFormProps {
  user: User | null;
  token: string | null;
}

export default function ApplicationForm({ user, token }: ApplicationFormProps) {
  const navigate = useNavigate();
  const [selectedDeptId, setSelectedDeptId] = useState('');
  const [course, setCourse] = useState('');
  const [gpa, setGpa] = useState('');
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Derived state: courses available for selected department
  const selectedDepartment = DEPARTMENTS.find(d => d.id === selectedDeptId);
  const coursesList = selectedDepartment ? selectedDepartment.courses : [];

  // Derived state: minimum GPA for selected course
  const selectedCourseObj = coursesList.find(c => c.name === course);
  const minGpaRequired = selectedCourseObj ? selectedCourseObj.minGPA : null;

  useEffect(() => {
    // Reset course choice if department changes
    setCourse('');
  }, [selectedDeptId]);

  useEffect(() => {
    // Check if the student has already applied
    const checkStatus = async () => {
      if (!token) return;
      try {
        const response = await fetch('/api/admission/status', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          if (data) {
            setAlreadyApplied(true);
          }
        }
      } catch (err) {
        console.error('Error checking application status:', err);
      } finally {
        setChecking(false);
      }
    };

    checkStatus();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeptId || !course || !gpa) {
      setError('Please provide all required admission fields.');
      return;
    }

    const gpaNum = parseFloat(gpa);
    if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4.0) {
      setError('GPA must be a valid numerical value between 0.00 and 4.00.');
      return;
    }

    // Real-time client-side GPA verification
    if (minGpaRequired !== null && gpaNum < minGpaRequired) {
      setError(`Your GPA (${gpaNum.toFixed(2)}) does not meet the minimum requirement of ${minGpaRequired.toFixed(2)} for ${course}.`);
      return;
    }

    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/admission/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ 
          department: selectedDepartment?.name || selectedDeptId, 
          course, 
          gpa: gpaNum 
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit application.');
      }

      setSuccess('Your academic application was successfully registered in the University database!');
      setAlreadyApplied(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during submission.');
    } finally {
      setSubmitting(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />
          <span className="text-slate-500 font-mono text-xs">Authenticating Portal Session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 relative bg-slate-50 min-h-[calc(100vh-140px)]">
      <div className="text-left mb-10">
        <h1 className="font-sans font-extrabold text-3xl tracking-tight text-slate-900 flex items-center gap-2">
          <FileText className="w-8 h-8 text-blue-700" />
          Admission Form
        </h1>
        <p className="text-slate-500 text-sm mt-2">
          Submit your academic credentials to the board for review and enrollment selection
        </p>
      </div>

      {alreadyApplied ? (
        <div className="university-card rounded-2xl p-8 text-center bg-white border border-slate-200 shadow-md">
          <div className="inline-flex p-3 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100 mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Application Already Registered</h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            You have already recorded your active academic application in our University Admission Portal. Each applicant is limited to one active application.
          </p>
          <div className="flex justify-center">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 py-2.5 px-6 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl transition-all shadow-md cursor-pointer"
            >
              Go to Status Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-700 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          {success && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-emerald-700 text-sm">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>{success}</div>
            </div>
          )}

          {/* Student Profile Overview Card (Locked) */}
          <div className="university-card rounded-xl p-6 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Applicant Identity Profile
              </h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase">
                System Verified
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs text-slate-400 mb-1">Full Legal Name</span>
                <div className="flex items-center gap-2.5 text-slate-900 font-medium">
                  <UserIcon className="w-4 h-4 text-slate-500" />
                  {user?.fullName}
                </div>
              </div>
              
              <div>
                <span className="block text-xs text-slate-400 mb-1">Academic Email</span>
                <div className="flex items-center gap-2.5 text-slate-900 font-medium">
                  <Mail className="w-4 h-4 text-slate-500" />
                  {user?.email}
                </div>
              </div>
            </div>
          </div>

          {/* Core Credentials Fields */}
          <div className="university-card rounded-xl p-8 bg-white space-y-6">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Academic Program & Qualifications
            </h3>

            {/* Department Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Academic Department
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Building className="w-5 h-5" />
                </span>
                <select
                  value={selectedDeptId}
                  onChange={(e) => setSelectedDeptId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 transition-all text-sm appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled>Select an Academic Department...</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id} className="text-slate-900 bg-white">{d.name}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Course Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Intended Program / Course of Study
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  disabled={!selectedDeptId}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 transition-all text-sm appearance-none cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
                  required
                >
                  <option value="" disabled>Select a Course of Study...</option>
                  {coursesList.map((c) => (
                    <option key={c.name} value={c.name} className="text-slate-900 bg-white">
                      {c.name} (Min GPA: {c.minGPA.toFixed(2)} • Fee: ${c.fee.toLocaleString()})
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                  </svg>
                </div>
              </div>
              {!selectedDeptId && (
                <p className="text-[11px] text-slate-400 mt-2 italic">
                  * Please select a department first to load its available courses.
                </p>
              )}
            </div>

            {/* Dynamic Fee & GPA Summary Helper Card */}
            {selectedCourseObj && (
              <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-xl grid grid-cols-2 gap-4 text-left">
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Minimum Required GPA</span>
                  <span className="text-sm font-bold text-slate-800">{selectedCourseObj.minGPA.toFixed(2)} / 4.00</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Annual Academic Tuition Fee</span>
                  <span className="text-sm font-bold text-blue-700">${selectedCourseObj.fee.toLocaleString()}</span>
                </div>
              </div>
            )}

            {/* GPA input & Dynamic Eligibility Helper */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Cumulative GPA (Grade Point Average)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                  <Percent className="w-4 h-4" />
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4.0"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  placeholder="3.85"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 transition-all text-sm"
                  required
                />
              </div>

              {/* Real-time Eligibility Helper Badge */}
              {course && gpa && (
                <div className="mt-3">
                  {minGpaRequired !== null && parseFloat(gpa) >= minGpaRequired ? (
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                      <CheckCircle className="w-4 h-4" />
                      GPA Meets Requirements: Your {parseFloat(gpa).toFixed(2)} meets the min threshold ({minGpaRequired.toFixed(2)})!
                    </div>
                  ) : minGpaRequired !== null ? (
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
                      <AlertCircle className="w-4 h-4" />
                      Eligibility Warning: This course requires a minimum GPA of {minGpaRequired.toFixed(2)}.
                    </div>
                  ) : null}
                </div>
              )}

              <p className="text-[11px] text-slate-500 mt-2">
                Provide your cumulative GPA scaled to the 4.00 standard. Requires certified transcripts.
              </p>
            </div>

            {/* Document checklist representation */}
            <div className="pt-3">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                Pre-packaged Supporting Documentation
              </span>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-700" />
                  <span>Verified Secondary High School transcripts (Academic record)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-700" />
                  <span>Personal Academic statement (Core motivation letter)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-700" />
                  <span>Official Dean/Advisor recommendation letter</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 italic">
                * Note: Standard documents are automatically aggregated and appended to this submission.
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 py-3 px-8 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-700/50 text-white font-bold rounded-xl transition-all duration-200 cursor-pointer shadow-md active:translate-y-px"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Submit Application
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
