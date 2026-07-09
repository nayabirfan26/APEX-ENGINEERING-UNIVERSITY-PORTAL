export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'student' | 'admin';
}

export interface Application {
  _id: string;
  userId: string;
  fullName: string;
  email: string;
  department: string;
  course: string;
  gpa: number;
  documents: string[];
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedAt: string;
}

export interface Course {
  name: string;
  minGPA: number;
  fee: number;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  courses: Course[];
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'swe',
    name: 'Department of Software Engineering',
    description: 'Pioneering cutting-edge development paradigms, software architectures, advanced coding techniques, cloud infrastructure systems, and modern Agile project methodologies.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Software Engineering', minGPA: 3.2, fee: 4500 },
      { name: 'BE Cloud Computing & DevOps', minGPA: 3.0, fee: 4200 }
    ]
  },
  {
    id: 'coe',
    name: 'Department of Computer Engineering',
    description: 'Developing high-performance microprocessors, custom system architectures, deep artificial intelligence paradigms, robotics controllers, and high-frequency digital circuits.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Computer Systems Engineering', minGPA: 3.1, fee: 4600 },
      { name: 'BE Artificial Intelligence & Robotics', minGPA: 3.4, fee: 5000 }
    ]
  },
  {
    id: 'ee',
    name: 'Department of Electrical Engineering',
    description: 'Innovating resilient smart grids, modern power electronics, communication signal processing, RF telecommunication devices, and micro-electromechanical systems.',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Electrical Power Engineering', minGPA: 2.8, fee: 4800 },
      { name: 'BE Electronics & Communication', minGPA: 2.9, fee: 4800 }
    ]
  },
  {
    id: 'me',
    name: 'Department of Mechanical Engineering',
    description: 'Engineering advanced materials, industrial combustion engines, high-speed automated mechatronics, thermodynamic heat exchangers, and precision aerospace structures.',
    imageUrl: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Mechanical Engineering', minGPA: 2.8, fee: 5000 },
      { name: 'BE Mechatronics Engineering', minGPA: 3.0, fee: 5200 }
    ]
  },
  {
    id: 'aae',
    name: 'Department of Aerospace & Avionics Engineering',
    description: 'Designing supersonic combustion ramjets, deep-space orbital trajectories, resilient high-altitude avionics systems, autonomous flight guidance, and micro-satellites.',
    imageUrl: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Aerospace Engineering', minGPA: 3.5, fee: 6000 },
      { name: 'BE Avionics Engineering', minGPA: 3.4, fee: 5800 }
    ]
  },
  {
    id: 'cse',
    name: 'Department of Civil & Structural Engineering',
    description: 'Constructing robust suspension bridges, high-density smart-city architectures, seismic-resilient reinforced concrete towers, and advanced geotech foundations.',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Civil Engineering', minGPA: 2.6, fee: 4700 },
      { name: 'BE Structural Engineering', minGPA: 2.8, fee: 4900 }
    ]
  },
  {
    id: 'cpe',
    name: 'Department of Chemical & Process Engineering',
    description: 'Optimizing high-throughput biochemical reactors, fluid catalytic cracking, mass thermal separation, sustainable fuel alternatives, and nanostructured polymers.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Chemical Engineering', minGPA: 2.7, fee: 4500 },
      { name: 'BE Petroleum & Gas Engineering', minGPA: 2.9, fee: 5100 }
    ]
  },
  {
    id: 'bme',
    name: 'Department of Biomedical Engineering',
    description: 'Developing cybernetic prosthetics, active bio-compatible implants, molecular cellular bioinformatics, medical diagnostics systems, and neuro-engineering tools.',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Biomedical Engineering', minGPA: 3.0, fee: 4600 },
      { name: 'BE Bio-Informatics Engineering', minGPA: 2.8, fee: 4400 }
    ]
  },
  {
    id: 'mme',
    name: 'Department of Materials & Metallurgical Engineering',
    description: 'Synthesizing superalloys, advanced semiconductor thin films, high-efficiency carbon nanotube composites, nanomaterials, and molecular-scale structures.',
    imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Materials Engineering', minGPA: 2.5, fee: 4200 },
      { name: 'BE Nanotechnology Engineering', minGPA: 3.1, fee: 4800 }
    ]
  },
  {
    id: 'ime',
    name: 'Department of Industrial & Manufacturing Engineering',
    description: 'Designing supply chain logisticians, highly optimized production operations, automated robotics assembly loops, human-systems integration, and lean management.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Industrial Engineering', minGPA: 2.5, fee: 4300 },
      { name: 'BE Manufacturing Automation', minGPA: 2.7, fee: 4500 }
    ]
  },
  {
    id: 'eve',
    name: 'Department of Environmental Engineering',
    description: 'Engineering carbon capture technologies, large-scale potable water filtration networks, municipal refuse conversion, and ecological renewable grid schemes.',
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Environmental Engineering', minGPA: 2.4, fee: 4000 },
      { name: 'BE Water Resource Management', minGPA: 2.5, fee: 4100 }
    ]
  },
  {
    id: 'cne',
    name: 'Department of Cyber Security & Network Engineering',
    description: 'Hardening active perimeter defenses, executing advanced penetration audits, configuring enterprise optic network pipelines, and building cryptographically secure backbones.',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    courses: [
      { name: 'BE Cyber Security', minGPA: 3.3, fee: 4800 },
      { name: 'BE Network Infrastructure', minGPA: 2.9, fee: 4300 }
    ]
  }
];
