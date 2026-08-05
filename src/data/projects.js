// src/data/projects.js

import project1 from '../assets/images/project1.png';
import project2 from '../assets/images/project2.png';
import project3 from '../assets/images/project3.png';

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
];
