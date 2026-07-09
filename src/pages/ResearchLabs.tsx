import React from 'react';

interface LabItem {
  title: string;
  desc: string;
  img: string;
}

const ResearchLabs: React.FC = () => {
  const labs: LabItem[] = [
    { 
      title: "Robotics & Automation Center", 
      desc: "Equipped with advanced industrial arms, drone testing tracks, and AI visual computing servers.", 
      img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: "Aerospace Propulsion Hangar", 
      desc: "Features low-speed wind tunnels and fluid dynamic simulation hardware for aerodynamic studies.", 
      img: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: "Cyber Security Operations Room", 
      desc: "A live infrastructure testing lab mimicking grid environments to train defensive penetration.", 
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80" 
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">🔬 Research Excellence & Advanced Labs</h1>
          <p className="text-slate-600 mt-2 max-w-2xl mx-auto">Exploring cutting-edge technology domains funded by global enterprise partners.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {labs.map((lab: LabItem, index: number) => (
            <div key={`lab-card-${index}`} className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition duration-300">
              <img src={lab.img} alt={lab.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{lab.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{lab.desc}</p>
                <span className="inline-block mt-4 text-xs font-semibold tracking-wider uppercase text-blue-900 bg-blue-50 px-3 py-1 rounded-full">
                  Active Status
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchLabs;