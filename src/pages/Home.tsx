import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  GraduationCap, 
  Award, 
  BookOpen, 
  CheckCircle, 
  ChevronRight, 
  Building, 
  Cpu, 
  Settings, 
  Zap, 
  Compass, 
  Activity, 
  Database, 
  Layers, 
  Shield, 
  Thermometer, 
  Users,
  Briefcase,
  ChevronLeft
} from 'lucide-react';
import { DEPARTMENTS } from '../types';

// Simple mapping for icons based on department ID to give each a custom tech feel
const DEPARTMENT_ICONS: Record<string, React.ReactNode> = {
  swe: <Cpu className="w-5 h-5 text-blue-700" />,
  coe: <Database className="w-5 h-5 text-blue-700" />,
  ee: <Zap className="w-5 h-5 text-blue-700" />,
  me: <Settings className="w-5 h-5 text-blue-700" />,
  aae: <Compass className="w-5 h-5 text-blue-700" />,
  cse: <Layers className="w-5 h-5 text-blue-700" />,
  cpe: <Thermometer className="w-5 h-5 text-blue-700" />,
  bme: <Activity className="w-5 h-5 text-blue-700" />,
  mme: <AtomIcon className="w-5 h-5 text-blue-700" />,
  ime: <Building className="w-5 h-5 text-blue-700" />,
  eve: <EarthIcon className="w-5 h-5 text-blue-700" />,
  cne: <Shield className="w-5 h-5 text-blue-700" />
};

function AtomIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.32 11.32l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  );
}

function EarthIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m-1.053 6A9 9 0 1118 7a9 9 0 01-2.053 11z" />
    </svg>
  );
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Apex Engineering Admissions 2026',
    title: 'Shaping the Next Generation of Global Engineers',
    description: 'Apex State University stands at the global frontier of software engineering, aerospace design, nanotechnology, and advanced analytics. Submit your credentials today and join a legacy of industrial innovators.',
  },
  {
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    tagline: 'World-Class Advanced Laboratories',
    title: 'Research Excellence in 12 Specialized Divisions',
    description: 'Our faculties house cutting-edge laboratory ecosystems funded by premier global partners, allowing students to publish patented solutions and operate high-fidelity experimental platforms.',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    tagline: '98% Graduate Placement Rate',
    title: 'Forging Direct Links with Technological Leaders',
    description: 'Secure your place in a collaborative university model designed for career readiness. Our alumni lead engineering pipelines in Silicon Valley, aviation, quantum intelligence, and sustainable design.',
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto rotate slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans">
      
      {/* Immersive Modern Hero Image Slider Component */}
      <section className="relative h-[620px] w-full overflow-hidden bg-slate-950 border-b border-slate-200">
        {/* Dynamic Slide Background with elegant cross-fade */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-40' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover scale-105 transform transition-transform duration-[4000ms]"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}

        {/* Elegant Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent z-10" />

        {/* Hero Slider Content */}
        <div className="absolute inset-0 flex items-center z-20 max-w-6xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            <div className="lg:col-span-8 space-y-6 text-left text-white">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-blue-600/30 backdrop-blur-md border border-blue-400/40 text-blue-300 text-xs font-bold rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {HERO_SLIDES[currentSlide].tagline}
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              
              <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
                {HERO_SLIDES[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button
                  onClick={() => navigate('/register')}
                  className="py-3.5 px-8 bg-blue-700 hover:bg-blue-850 text-white font-bold rounded-xl transition-all shadow-lg text-center cursor-pointer flex items-center justify-center gap-2 border border-blue-500"
                >
                  Apply for Admission
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('faculties');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-3.5 px-8 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 hover:border-white/40 backdrop-blur-sm transition-all text-center cursor-pointer"
                >
                  Explore Divisions
                </button>
              </div>
            </div>

            {/* Quick Stats sidebar widget inside Slider */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-2xl p-6 bg-slate-900/85 backdrop-blur-lg border border-white/10 shadow-2xl space-y-6 text-white text-left">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="p-2 bg-blue-600/20 rounded-xl text-blue-400 border border-blue-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Admissions Guidelines</h3>
                    <p className="text-slate-400 text-[10px] font-mono tracking-wider">CYCLE UPDATE: REVIEW PHASE 1</p>
                  </div>
                </div>
                
                <div className="space-y-3.5 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>12 Divisions:</strong> Direct evaluation against strict department GPA metrics.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Tuition Mapping:</strong> Fully transparent, research-indexed fees.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Real-time Decisions:</strong> Interactive timeline tracker for candidates.</span>
                  </div>
                </div>
                
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-center">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">National Engineering Rank</span>
                  <span className="block text-2xl font-extrabold text-blue-400 mt-0.5">#1 Innovative Academy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Left & Right Slider Arrows */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 text-white/70 hover:text-white transition-all z-30 cursor-pointer hidden md:block"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 text-white/70 hover:text-white transition-all z-30 cursor-pointer hidden md:block"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slider Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-blue-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Statistics Grid */}
      <section className="py-12 bg-white border-b border-slate-200 px-6 sm:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4">
            <span className="block text-3xl sm:text-4xl font-extrabold text-blue-700">15,000+</span>
            <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mt-1.5 flex items-center justify-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" /> Global Alumni
            </span>
          </div>
          <div className="p-4">
            <span className="block text-3xl sm:text-4xl font-extrabold text-blue-700">120+</span>
            <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mt-1.5 flex items-center justify-center gap-1">
              <Building className="w-3.5 h-3.5 text-slate-400" /> Research Labs
            </span>
          </div>
          <div className="p-4">
            <span className="block text-3xl sm:text-4xl font-extrabold text-blue-700">98%</span>
            <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mt-1.5 flex items-center justify-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" /> Placement Rate
            </span>
          </div>
          <div className="p-4">
            <span className="block text-3xl sm:text-4xl font-extrabold text-blue-700">45+</span>
            <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mt-1.5 flex items-center justify-center gap-1">
              <Award className="w-3.5 h-3.5 text-slate-400" /> Patents Granted
            </span>
          </div>
        </div>
      </section>

      {/* Public Division List Section */}
      <section id="faculties" className="py-20 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest block">FACULTIES OF DISTINCTION</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Our 12 Engineering Divisions</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto">
            Each department operates cutting-edge laboratories, offering fully accredited programs with tailored academic pathways and industry-indexed tuitions.
          </p>
        </div>

        {/* Grid of 12 distinct cards with images, program metrics, and descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEPARTMENTS.map((dept) => (
            <div key={dept.id} className="university-card rounded-2xl bg-white border border-slate-200/80 hover:border-blue-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-left group overflow-hidden shadow-sm">
              <div>
                {/* Department Image at the Top */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img 
                    src={dept.imageUrl} 
                    alt={dept.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Dynamic Course Badge Count */}
                  <span className="absolute top-3.5 right-3.5 bg-slate-900/85 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/10">
                    {dept.courses.length} Programs
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-blue-50 text-blue-700 rounded-lg group-hover:bg-blue-100 transition-colors">
                      {DEPARTMENT_ICONS[dept.id] || <Cpu className="w-5 h-5" />}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-700 transition-colors leading-snug">
                      {dept.name}
                    </h3>
                  </div>

                  {/* Descriptive text */}
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {dept.description}
                  </p>

                  <div className="h-[1px] bg-slate-100 my-3" />
                  
                  {/* Embedded dynamic courses under this division */}
                  <div className="space-y-3">
                    {dept.courses.map((course, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200/50 rounded-xl p-3 text-xs flex flex-col justify-between hover:bg-slate-100/50 transition-colors">
                        <div className="font-semibold text-slate-800 leading-tight">{course.name}</div>
                        <div className="flex items-center justify-between text-slate-500 mt-2 font-mono text-[10px]">
                          <span>Min GPA: <strong className="text-blue-700">{course.minGPA.toFixed(2)}</strong></span>
                          <span>Annual Fee: <strong className="text-slate-800">${course.fee.toLocaleString()}</strong></span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="px-6 pb-6">
                <button
                  onClick={() => navigate('/register')}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-blue-700 hover:text-white border border-slate-200 hover:border-blue-700 text-slate-700 font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  Apply to Division
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admissions Criteria Info Section */}
      <section className="py-16 bg-white border-t border-slate-200 px-6 sm:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto text-left">
          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <BookOpen className="w-7 h-7 text-blue-700" />
            <h2 className="text-2xl font-extrabold text-slate-900">Academic Integrity & Eligibility</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-600">
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Standard Admission Process</h3>
              <p className="leading-relaxed">
                Applicants must register a verified academic profile containing legal identity records. Only one program path can be locked in review at any point in the cycle.
              </p>
              <p className="leading-relaxed">
                Upon submitting credentials via the Admission Form, the Board of Governors conducts double-blind dossier auditing.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Eligibility Standards</h3>
              <p className="leading-relaxed">
                The minimum GPA benchmarks represent real-time threshold calculations based on division capacities. GPAs are calculated on standard 4.00 cumulative scales.
              </p>
              <p className="leading-relaxed">
                Qualified candidates whose GPA meets the division minimum are logged in queue. Admission updates are rendered live on the status timeline.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
