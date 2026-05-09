'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

export default function About() {
  const services = [
    {
      title: 'Web Application Development',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      )
    },
    {
      title: 'Mobile Application Development',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      )
    },
    {
      title: 'Problem Solving',
      icon: (
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="about">
      <FadeIn>
        <h2 className="text-5xl font-bold text-center mb-24 text-gray-800">About Me</h2>
      </FadeIn>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <FadeIn direction="right" delay={0.2}>
          <div className="relative flex justify-center">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-[10px] border-white shadow-2xl profile-glow"
            >
              <Image 
                alt="Samsun Graduation" 
                width={450} 
                height={450} 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida/ADBb0uj2wOvkQhi6ksIDun4xEm8t999tXZHC9ej4jivELeYmYpBMX0qMYC8_Er6ucTCD6GWvScj8QZ5I5jtcr1KgWzeqiHWV3YqI7TevKMLmwFhxKiqo8ubfN1S7nqbtEVuALy_bF8jOq4d9RlJoumy8wQgEIR7jNhd5sXM0-gwY-257-3Mjy16iVfEgDbUaZ0-wCBYOjY7dcDMf7HWbspxn-GKux_xsWyzIdgyau7NZ-QjpqzR1Q8lqGwWNQBzabC9wslqfBT1C00oY" 
                style={{ objectPosition: '25% 65%' }}
              />
            </motion.div>
          </div>
        </FadeIn>

        {/* Right: Text Content */}
        <div data-purpose="about-text">
          <FadeIn direction="left" delay={0.3}>
            <h3 className="text-3xl font-bold mb-6 text-gray-800">I&apos;m <span className="gradient-text">Samsun Nahar</span></h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg font-medium">
              I completed my Diploma in Engineering and am passionate about building modern, responsive, and user-friendly web applications. <br /><br />
              I specialize in frontend and full-stack development using technologies like React, Next.js, Tailwind CSS, Node.js, and MongoDB. I enjoy turning ideas into clean, interactive digital experiences with smooth animations and modern UI/UX design. <br /><br />
              I’m continuously learning new technologies and improving my skills to create scalable, high-performance applications for startups, businesses, and personal brands.
            </p>
          </FadeIn>

          {/* Service List */}
          <FadeIn direction="up" delay={0.4} stagger>
            <div className="space-y-4">
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10, backgroundColor: 'rgba(143, 135, 241, 0.05)' }}
                  className="glass-card p-5 rounded-2xl flex items-center gap-4 cursor-default"
                >
                  <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
                    {service.icon}
                  </div>
                  <span className="font-bold text-gray-700">{service.title}</span>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

  );
}

