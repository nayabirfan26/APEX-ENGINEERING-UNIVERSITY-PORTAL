import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  FileCheck, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  Mail, 
  GraduationCap, 
  Percent, 
  RefreshCw,
  Building
} from 'lucide-react';
import { User, Application, DEPARTMENTS } from '../types';

interface AdminDashboardProps {
  user: User | null;
  token: string | null;
}

export default function AdminDashboard({ user, token }: AdminDashboardProps) {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchApplications = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch('/api/admission/admin/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setApps(data);
      } else {
        const errorData = await response.json();
        setMessage({ text: errorData.message || 'Failed to fetch admissions list.', type: 'error' });
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
      setMessage({ text: 'Error connecting to the admission server.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [token]);

  const handleUpdateStatus = async (appId: string, status: 'Approved' | 'Rejected') => {
    if (!token) return;
    setUpdatingId(appId);
    setMessage(null);

    try {
      const response = await fetch(`/api/admission/admin/status/${appId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update application state.');
      }

      // Update local state dynamically
      setApps((prevApps) =>
        prevApps.map((a) => (a._id === appId ? { ...a, status } : a))
      );

      setMessage({
        text: `Successfully registered ${status.toLowerCase()} decision for candidate.`,
        type: 'success'
      });
    } catch (err: any) {
      setMessage({ text: err.message || 'Failed to record decision.', type: 'error' });
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Metrics calculators
  const totalCount = apps.length;
  const pendingCount = apps.filter((a) => a.status === 'Pending').length;
  const approvedCount = apps.filter((a) => a.status === 'Approved').length;
  const rejectedCount = apps.filter((a) => a.status === 'Rejected').length;

  // Filtered applications list
  const filteredApps = apps.filter((a) => {
    const matchesSearch =
      a.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.course.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesDept = deptFilter === 'All' || a.department === deptFilter;
    
    return matchesSearch && matchesStatus && matchesDept;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 relative bg-slate-50 min-h-[calc(100vh-140px)]">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-slate-200 pb-6 relative z-10">
        <div>
          <h1 className="font-sans font-extrabold text-3xl tracking-tight text-slate-900 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-blue-700" />
            Admissions Board Console
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Review and govern university admission requests for the upcoming academic term
          </p>
        </div>
        <button
          onClick={fetchApplications}
          className="flex items-center gap-2 py-2 px-4 bg-white hover:bg-slate-50 text-slate-700 rounded-xl transition-all text-xs font-semibold cursor-pointer border border-slate-200 shadow-sm"
        >
          <RefreshCw className="w-4 h-4 text-blue-700" />
          Synchronize Dossiers
        </button>
      </div>

      {/* Statistics board panels (MERN Grid Style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10">
        <div className="university-card rounded-xl p-5 bg-white flex items-center justify-between border border-slate-200 shadow-sm">
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Total Submissions</span>
            <span className="block text-3xl font-extrabold text-slate-900 mt-1">{totalCount}</span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-700 rounded-lg border border-blue-100">
            <FileCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="university-card rounded-xl p-5 bg-white flex items-center justify-between border border-slate-200 shadow-sm">
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Pending Review</span>
            <span className="block text-3xl font-extrabold text-amber-600 mt-1">{pendingCount}</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-700 rounded-lg border border-amber-100">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="university-card rounded-xl p-5 bg-white flex items-center justify-between border border-slate-200 shadow-sm">
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Approved Dossiers</span>
            <span className="block text-3xl font-extrabold text-emerald-600 mt-1">{approvedCount}</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100">
            <ThumbsUp className="w-5 h-5" />
          </div>
        </div>

        <div className="university-card rounded-xl p-5 bg-white flex items-center justify-between border border-slate-200 shadow-sm">
          <div>
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Rejected Dossiers</span>
            <span className="block text-3xl font-extrabold text-rose-600 mt-1">{rejectedCount}</span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-700 rounded-lg border border-rose-100">
            <ThumbsDown className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Message Notifications banner */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm transition-all ${
          message.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
            : 'bg-rose-50 border-rose-200 text-rose-800'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-rose-600" />
          )}
          <div>{message.text}</div>
        </div>
      )}

      {/* Control Filters & Search Tool rail */}
      <div className="university-card rounded-xl p-5 bg-white border border-slate-200 mb-6 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 relative z-10 shadow-sm">
        {/* Search bar input */}
        <div className="relative flex-grow max-w-xl">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search candidate name, email, or course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 transition-all"
          />
        </div>

        {/* Dynamic Department Filter */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-slate-400" />
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider">Department:</span>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="py-1.5 px-3 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Status filtering toggle buttons */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ml-0 md:ml-4">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              Status:
            </span>
            <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
              {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase transition-all cursor-pointer ${
                    statusFilter === status
                      ? 'bg-blue-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main applications spreadsheet table */}
      {loading ? (
        <div className="university-card rounded-xl p-12 bg-white border border-slate-200 flex justify-center items-center shadow-sm relative z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin" />
            <span className="text-slate-500 font-mono text-xs">Querying Student Records...</span>
          </div>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="university-card rounded-xl p-12 bg-white border border-slate-200 text-center shadow-sm relative z-10">
          <p className="text-slate-500 text-sm font-semibold">No student applications found matching your specified filters.</p>
        </div>
      ) : (
        <div className="university-card rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm relative z-10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px] font-bold tracking-wider uppercase">
                  <th className="py-4 px-5">Candidate profile</th>
                  <th className="py-4 px-5">Department / Program</th>
                  <th className="py-4 px-5">GPA Quotient</th>
                  <th className="py-4 px-5">Submission Date</th>
                  <th className="py-4 px-5 text-center">Assessed Status</th>
                  <th className="py-4 px-5 text-right">Governing Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredApps.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/55 transition-colors">
                    {/* Candidate name & email */}
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900 text-sm">{app.fullName}</div>
                      <div className="text-slate-500 text-xs font-mono flex items-center gap-1.5 mt-0.5">
                        <Mail className="w-3 h-3 text-slate-400" />
                        {app.email}
                      </div>
                    </td>

                    {/* Department and Program selected */}
                    <td className="py-4 px-5">
                      <div className="text-slate-500 text-[11px] font-semibold uppercase tracking-tight flex items-center gap-1 mb-0.5">
                        <Building className="w-3 h-3 text-slate-400" />
                        {app.department || "General Academy"}
                      </div>
                      <div className="text-slate-800 font-medium flex items-center gap-1.5 text-xs">
                        <GraduationCap className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
                        {app.course}
                      </div>
                    </td>

                    {/* GPA */}
                    <td className="py-4 px-5">
                      <span className="font-mono text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded">
                        <Percent className="inline w-3 h-3 text-blue-700 mr-0.5 -mt-0.5" />
                        {app.gpa.toFixed(2)}
                      </span>
                    </td>

                    {/* Applied date */}
                    <td className="py-4 px-5 text-slate-500 text-xs font-mono">
                      {formatDate(app.appliedAt)}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-5 text-center">
                      {app.status === 'Approved' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold uppercase rounded-full">
                          <CheckCircle className="w-3 h-3" /> Approved
                        </span>
                      ) : app.status === 'Rejected' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold uppercase rounded-full">
                          <XCircle className="w-3 h-3" /> Rejected
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold uppercase rounded-full">
                          <Clock className="w-3 h-3" /> Pending
                        </span>
                      )}
                    </td>

                    {/* Action buttons (Approve / Reject) */}
                    <td className="py-4 px-5 text-right">
                      {app.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-2.5">
                          <button
                            onClick={() => handleUpdateStatus(app._id, 'Approved')}
                            disabled={updatingId !== null}
                            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg border border-emerald-200 transition-all hover:scale-105 cursor-pointer disabled:opacity-50"
                            title="Approve Candidate"
                          >
                            <ThumbsUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(app._id, 'Rejected')}
                            disabled={updatingId !== null}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg border border-rose-200 transition-all hover:scale-105 cursor-pointer disabled:opacity-50"
                            title="Reject Candidate"
                          >
                            <ThumbsDown className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Decision Saved</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
