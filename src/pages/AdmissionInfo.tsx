import React from 'react';
import { Link } from 'react-router-dom';

const AdmissionInfo: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 border-b pb-4 border-slate-100">
          🏫 Admissions Guidelines & Policy (2026-2027)
        </h1>
        
        <p className="text-slate-600 mb-8 text-lg">
          Welcome to Apex Engineering University. Our admission process is entirely merit-based, evaluated dynamically against engineering branch prerequisites.
        </p>

        <div className="space-y-6">
          <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-xl font-bold text-blue-950 mb-2">📥 Basic Eligibility Criteria</h3>
            <ul className="list-disc pl-5 text-slate-700 space-y-1">
              <li>Minimum GPA varies by department (e.g., Aerospace requires 3.5, Software requires 3.2).</li>
              <li>Strong foundation in Mathematics and Physics is mandatory.</li>
              <li>High school transcript and recommendation letters must be uploaded during portal application.</li>
            </ul>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">⏱️ Admission Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mt-4">
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <span className="font-bold text-blue-900 block">Phase 1: Applications Open</span>
                <span className="text-slate-500">July 1, 2026</span>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <span className="font-bold text-amber-600 block">Phase 2: Review Process</span>
                <span className="text-slate-500">August 15, 2026</span>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <span className="font-bold text-emerald-600 block">Phase 3: Orientation</span>
                <span className="text-slate-500">September 1, 2026</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/register" className="inline-block bg-blue-900 hover:bg-blue-950 text-white font-semibold py-3 px-8 rounded-xl shadow-lg transition duration-300">
            Start Your Application Now &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdmissionInfo;