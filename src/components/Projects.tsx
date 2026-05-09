'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from './animations/FadeIn';
import Magnetic from './animations/Magnetic';

const projects = [
  {
    id: 1,
    title: 'Checkout UI',
    category: 'Web Application',
    description: 'A clean, focused checkout UI for an e-commerce platform. Designed to reduce friction and maximize conversions through clear layout, validation, and trust-building elements.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uj2wOvkQhi6ksIDun4xEm8t999tXZHC9ej4jivELeYmYpBMX0qMYC8_Er6ucTCD6GWvScj8QZ5I5jtcr1KgWzeqiHWV3YqI7TevKMLmwFhxKiqo8ubfN1S7nqbtEVuALy_bF8jOq4d9RlJoumy8wQgEIR7jNhd5sXM0-gwY-257-3Mjy16iVfEgDbUaZ0-wCBYOjY7dcDMf7HWbspxn-GKux_xsWyzIdgyau7NZ-QjpqzR1Q8lqGwWNQBzabC9wslqfBT1C00oY',
    objectPosition: '10% 55%',
    repo: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'Clinic Dashboard',
    category: 'Web Application',
    description: 'Clinic management dashboard built for clarity and efficiency. Prioritizes quick access to patient data, appointment stats, and admin tools via clear layout and visual hierarchy.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uj2wOvkQhi6ksIDun4xEm8t999tXZHC9ej4jivELeYmYpBMX0qMYC8_Er6ucTCD6GWvScj8QZ5I5jtcr1KgWzeqiHWV3YqI7TevKMLmwFhxKiqo8ubfN1S7nqbtEVuALy_bF8jOq4d9RlJoumy8wQgEIR7jNhd5sXM0-gwY-257-3Mjy16iVfEgDbUaZ0-wCBYOjY7dcDMf7HWbspxn-GKux_xsWyzIdgyau7NZ-QjpqzR1Q8lqGwWNQBzabC9wslqfBT1C00oY',
    objectPosition: '48% 55%',
    repo: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'Corporate Website',
    category: 'Web Application',
    description: 'Corporate website for an Algerian agri-food distributor, focused on trust-building through clear structure, strong visuals, and intuitive navigation.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uj2wOvkQhi6ksIDun4xEm8t999tXZHC9ej4jivELeYmYpBMX0qMYC8_Er6ucTCD6GWvScj8QZ5I5jtcr1KgWzeqiHWV3YqI7TevKMLmwFhxKiqo8ubfN1S7nqbtEVuALy_bF8jOq4d9RlJoumy8wQgEIR7jNhd5sXM0-gwY-257-3Mjy16iVfEgDbUaZ0-wCBYOjY7dcDMf7HWbspxn-GKux_xsWyzIdgyau7NZ-QjpqzR1Q8lqGwWNQBzabC9wslqfBT1C00oY',
    objectPosition: '80% 55%',
    repo: '#',
    demo: '#'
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
          <span className="text-white font-bold text-lg bg-brand-primary/80 px-6 py-2 rounded-full shadow-lg">View Details</span>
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
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdZN1ZTXTpxm0qSQU4BAd7xyV0kWSJKS28qxXn-kDvdgn_i0UFXRNMRjJRJ1tZBYzFGZ4IizF7SdoK-sGLtgSbpcfK4LBVD2MajlB33ik3rd7CoeHqwwLTe56_2HQVHJP5Og4cXZdMblrp5_yVPV8T2FsWKLoARMQCQ9SaaMm6BbHyI31mNHxsVBQjqdOBMb_vy1t0fzbu5wREZtaf91-k9lTrz2YEOvhQjNZgNUCDIsJeBTdP9oPZY__kxjyM1vOzy9uTKOOAaw" 
              className="opacity-70"
            />
          </a>
        </Magnetic>
        <Magnetic>
          <button className="btn-gradient px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
            Demo 
            <Image 
              alt="Play" 
              width={14} 
              height={14} 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3eZso8Jh2T7Qjjoac0k4yk2l8mvvw3KCwyf0j0JjKNdVNO2auTFj83zFiXi04FqQ-8xvg9Yy1es138O5OKSjpXG0Rf8fkd4TtjrmGkuZv8o5bHccaWsQXQOUA0HJ5yKDq_5cDBy36mdSBOspJu-dAxBks1aDws6dCIVxv8cuxMT8lBmZt2MN2B0Gcj8wSuRdN_pwpNSqyreCWl3P3jZ1NrGySt540N9QUYK7iESFZW8_wW2_FXVnAMZO51vxEsDAYaAgbPOs4ew" 
            />
          </button>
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
          <div className="bg-white/80 p-1.5 rounded-2xl border border-brand-primary/10 flex relative shadow-sm backdrop-blur-sm">
            <motion.div
              layoutId="activeTab"
              className="absolute bg-brand-primary rounded-xl h-[calc(100%-12px)] my-1.5"
              style={{ width: 'calc(50% - 6px)', left: activeCategory === 'Web Application' ? 6 : 'calc(50% + 0px)' }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
            <button 
              onClick={() => setActiveCategory('Web Application')}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-colors relative z-10 ${activeCategory === 'Web Application' ? 'text-white' : 'text-gray-500 hover:text-gray-800'}`}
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

