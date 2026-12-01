// src/data/projects.js

import project1 from '../assets/images/project1.png';
import project2 from '../assets/images/project2.png';
import project3 from '../assets/images/project3.png';
import donorsphereImg from '../assets/images/donorsphere.png';
import bhoomilensImg from '../assets/images/bhoomilens.png';

export const projects = [
  {
    id: 1,
    title: 'Full Stack E-Commerce Website',
    description:
      'Developed a scalable e-commerce application with authentication, product management, shopping cart, and REST API backend. Features JWT auth, admin dashboard, and real-time cart updates.',
    image: project1,
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
    category: 'Full Stack',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    color: '#3b82f6',
  },
  {
    id: 2,
    title: 'Task Management Application',
    description:
      'Built a CRUD-based task management application using Express.js and MongoDB with efficient task organization, priority labels, drag-and-drop reordering, and due date tracking.',
    image: project2,
    tech: ['Express.js', 'MongoDB', 'JavaScript', 'REST API'],
    category: 'Backend',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    color: '#06b6d4',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description:
      'Designed and developed a fully responsive personal portfolio website optimized for desktop and mobile devices with modern UI, smooth animations, and dark/light mode.',
    image: project3,
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    category: 'Frontend',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    color: '#a855f7',
  },
  {
    id: 4,
    title: 'DonorSphere AI – Intelligent Blood Supply and Emergency Coordination Network',
    description:
      'Developed an intelligent blood donation and emergency coordination platform that connects blood donors, hospitals, and blood banks. Features include smart donor matching, emergency SOS requests, hospital blood stock management, nearby donor discovery, location-based donor search, and an AI-powered chatbot to improve emergency blood availability.',
    image: donorsphereImg,
    tech: ['React.js', 'Vite', 'Python', 'FastAPI', 'Firebase', 'Gemini AI'],
    features: [
      'Smart Blood Donor Matching',
      'Emergency SOS Coordination',
      'Hospital Blood Stock Management',
      'Nearby Donor and Blood Bank Discovery',
      'AI-Powered Chatbot',
      'Location-Based Donor Search',
    ],
    category: 'Full Stack + AI',
    // Replace '#' with actual Live Demo and GitHub URLs when ready
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    color: '#ec4899',
  },
  {
    id: 5,
    title: 'BhoomiLens AI – Intelligent Land Record Digitization and Validation System',
    description:
      'Developed an AI-powered land record digitization and validation platform that processes scanned land documents, handwritten records, maps, and PDFs. Uses OCR, computer vision, and NLP techniques for text extraction, landowner information extraction, and automated land record validation.',
    image: bhoomilensImg,
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'NestJS', 'Firebase', 'OCR', 'Computer Vision', 'NLP'],
    features: [
      'AI-Based Document Digitization',
      'OCR-Based Text Extraction',
      'Handwritten Record Processing',
      'Landowner Information Extraction',
      'Land Record Validation',
      'Document and Map Processing',
    ],
    category: 'AI + Full Stack',
    // Replace '#' with actual Live Demo and GitHub URLs when ready
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    color: '#10b981',
  },
];
