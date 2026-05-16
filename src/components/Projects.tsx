'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from './animations/FadeIn';
import Magnetic from './animations/Magnetic';
import { FaPlay } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: ' SunCart – Summer Essentials Store',
    category: 'Web Application',
    description: 'SunCart is a responsive e-commerce platform designed for seamless online shopping experiences. The application includes product categories, interactive UI components, dynamic product management, and modern responsive design principles.',
    image: '/sun.png',
    objectPosition: '10% 5%',
    repo: 'https://github.com/samsunnaharsrity/category-a8-suncart',
    demo: ' https://category-a8-suncart.vercel.app'
  },
  {
    id: 2,
    title: 'KeenKeeper',
    category: 'Web Application',
    description: 'A responsive full-stack assignment management web application with authentication, dynamic data rendering, and interactive user features built for smooth performance and clean user experience.',
    image: '/kinekeeper.png',
    objectPosition: '8% 5%',
    repo: 'https://github.com/samsunnaharsrity/Assignment-7',
    demo: 'https://assignment-7-nine-bice.vercel.app'
  },
  {
    id: 3,
    title: 'Job Application Tracker',
    category: 'Web Application',
    description: 'A modern responsive web project developed using HTML, CSS, and JavaScript. The application focuses on clean design, smooth user interaction, and mobile-friendly layouts while demonstrating frontend development fundamentals.',
    image: '/job.png',
    objectPosition: '80% 5%',
    repo: 'https://github.com/samsunnaharsrity/assignment-4',
    demo: ' https://samsunnaharsrity.github.io/assignment-4/'
  }
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 15);
    setRotateY((centerX - x) / 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card rounded-3xl overflow-hidden p-6 flex flex-col h-full"
    >
      <div className="bg-gray-100 rounded-2xl mb-6 overflow-hidden aspect-video relative group">
        <Image 
          alt={project.title} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110" 
          src={project.image} 
          style={{ objectPosition: project.objectPosition }}
        />
        <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white font-bold text-lg bg-brand-primary/80 px-6 py-2 rounded-full shadow-lg"
        >
          View Details
        </a>
        </div>
      </div>
      <h4 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h4>
      <p className="text-gray-500 text-sm mb-8 leading-relaxed flex-grow font-medium">
        {project.description}
      </p>
      <div className="flex items-center justify-between">
        <Magnetic>
          <a className="text-sm font-bold text-brand-primary hover:text-brand-secondary flex items-center gap-2 transition-colors" href={project.repo}>
            Repository 
            <Image 
              alt="GitHub" 
              width={16} 
              height={16} 
              src="/github.png" 
              className="opacity-70"
            />
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 "
          >
            Demo
            <FaPlay size={12} />
          </a>
        </Magnetic>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Web Application');

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="projects">
      <FadeIn>
        <h2 className="text-5xl font-bold text-center mb-16 text-gray-800">My Projects</h2>
      </FadeIn>
      
      {/* Filter Tabs */}
      <FadeIn delay={0.2}>
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 rounded-2xl border border-brand-primary/10 flex relative shadow-sm backdrop-blur-sm">
            <motion.div
              layoutId="activeTab"
              className="absolute bg-brand-primary rounded-xl h-[calc(100%-12px)] my-1.5"
              style={{ width: 'calc(50% - 6px)', left: activeCategory === 'Web Application' ? 6 : 'calc(50% + 0px)' }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
            <button 
              onClick={() => setActiveCategory('Web Application')}
              className={`px-8 py-2.5 text-center rounded-xl text-sm font-bold transition-colors relative z-10 ${activeCategory === 'Web Application' ? 'text-white' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Web Application
            </button>
            <button 
              onClick={() => setActiveCategory('Mobile Application')}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-colors relative z-10 ${activeCategory === 'Mobile Application' ? 'text-white' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Mobile Application
            </button>
          </div>
        </div>
      </FadeIn>


      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="wait">
          {projects.filter(p => p.category === activeCategory).map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 0.1} className="h-full">
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

