'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';
import Magnetic from './animations/Magnetic';

export default function Contact() {
  const socials = [
    { alt: 'Github', icon: '/github.png', href: 'https://github.com/samsunnaharsrity' },
    { alt: 'Gmail', icon: '/gmail.png', href: 'mailto:samsunnaharsrity@gmail.com' },
    { alt: 'WhatsApp', icon: '/wp.png', href: 'https://wa.me/8801872072303' },
    { alt: 'LinkedIn', icon: '/linkedin.png', href: 'https://linkedin.com/in/samsunnahar' },
  ];

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto relative" id="contact">
      <div className="ambient-glow bottom-0 left-1/2 -translate-x-1/2 opacity-20" />
      <FadeIn>
        <h2 className="text-5xl font-bold text-center mb-16 text-gray-800">Contact</h2>
      </FadeIn>
      
      <FadeIn delay={0.2}>
        <div className="max-w-2xl mx-auto glass-card rounded-[2rem] p-8 lg:p-12 relative z-10">
          <form  
          action="https://formsubmit.co/samsunnaharsrity@gmail.com"
 
          method="POST"
  
          className="space-y-6">
            {['Name', 'Email'].map((label) => (
              <div key={label} data-purpose="form-group">
                <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>
                <input 
                  className="w-full bg-white/50 border border-brand-primary/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 transition-all duration-300 placeholder:text-gray-400 text-gray-800 font-medium"

                  type={label === 'Email' ? 'email' : 'text'} 
                  placeholder={`Your ${label}`}
                />
              </div>
            ))}
            <div data-purpose="form-group">
              <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
              <textarea 
                name="message"
                className="w-full bg-white/50 border border-brand-primary/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/5 transition-all duration-300 placeholder:text-gray-400 text-gray-800 font-medium" 
                rows={5}
                placeholder="How can I help you?"
              ></textarea>
            </div>
            <div className="flex justify-end">
              <Magnetic>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gradient px-12 py-4 rounded-2xl font-bold text-lg shadow-xl" 
                  type="submit"
                >
                  Send a message
                </motion.button>
              </Magnetic>
            </div>
          </form>
        </div>
      </FadeIn>
      
      {/* Social Icons Center Bottom */}
      <div className="mt-20 flex justify-center gap-8 relative z-10">
        {socials.map((social) => (
          <Magnetic key={social.alt}>
            <a className="p-4 bg-white rounded-2xl shadow-sm border border-brand-primary/5 hover:border-brand-primary/30 hover:shadow-md transition-all duration-300 group" 
            
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            >
              <Image 
                alt={social.alt} 
                width={24} 
                height={24} 
                className="opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" 
                src={social.icon} 
              />
            </a>
          </Magnetic>
        ))}
      </div>
    </section>

  );
}

