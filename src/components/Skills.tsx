'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';

const skills = [
  { name: 'HTML', icon: '/html.png', color: 'bg-orange-500', level: 8 },
  { name: 'Node.js', icon: '/node.png', color: 'bg-blue-400', level: 8 },
  { name: 'CSS', icon: '/css.png', color: 'bg-blue-500', level: 8 },
  // { name: 'Laravel', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzK4QqmaTLjDWUGDOj-s5e7JsszPGdLWnkTEsm6GGmJ4Z3imq8GfuC5M5xYV3a9OVKofI9tBoUOflokC2fUAFly5Y22PJkXTuUgWRceVwsVg0gYddLWyKuULslCpvdZ6C-m2oIsodOSwnhnFGfZ9R39nr0Vsg2oPYCCPiwGaUdPP88RwtF4dDX_VjU0JQvJBo1p8rqqyU3gOqwauoq3SLRIgtXjEoPRb8OvTmhsi_TG0UivYC8oRtitEoT9LaUahgVvL8IwbPOHA', color: 'bg-red-600', level: 7 },
  { name: 'JS', icon: '/js.png', color: 'bg-yellow-400', level: 8 },
  // { name: 'Django', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpvqI8fGyiL9PaZDONElGgw-unIICYI_incOLitRfAVI6DNecf5Do9gob6udq3Kwxg-VP23dNbOF5i7LDnN_cfPI-2bfFvuUM_giR2GsycUydgnRrtR35Bs73uFbqOszsSY4QGeB3XDHwvHzPNsWfv-uXRFYaPxu1Za7X4UAHu754uhXuSNJkPdbNV8rt9Qip99YL-e-NXJZWDZ8yymtts2KOyAYtHk5fbfLFUKVen1Gztk-NKXfEEXlpn_4nynF0qDap92lzZhA', color: 'bg-green-700', level: 7 },
  { name: 'React', icon: '/react.png', color: 'bg-cyan-400', level: 8 },
  // { name: 'Flutter', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVsJz2f2duW0SlXjklsKQquvP6Sc_q1DlLhwQeGrz66QXx8IHiOG-2sh8TJbI4CbQ2lekNlwQL6u8Tv31VklsjUoOCH2dNTaZKJrrw4lHGza44Xwn0qCBVGRPFC_7GLSUZvibBApJBd6s_O4B9kSoobuUlPgdK9f2-RCYIGBkldxiIgErB7jAyokb21aNdRmy4JQlwxSO-wvN4XV7-uGSQ9LOAQcShaPYqZSkfRLPRp9SF1A1dvZ1niCELHJi6ZBtfZS3oc4MljA', color: 'bg-blue-600', level: 7 },
];

export default function Skills() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="skills">
      <FadeIn>
        <h2 className="text-5xl font-bold text-center mb-20 text-gray-800">My Skills</h2>
      </FadeIn>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
        {skills.map((skill, idx) => (
          <FadeIn key={skill.name} delay={idx * 0.05} direction={idx % 2 === 0 ? 'right' : 'left'}>
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4 w-28">
                <div className="p-2 bg-white shadow-sm rounded-lg border border-gray-100 group-hover:border-brand-primary/30 transition-all">
                  <Image 
                    alt={skill.name} 
                    width={20} 
                    height={20} 
                    src={skill.icon} 
                    className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all duration-500" 
                  />
                </div>
                <span className="font-bold text-gray-600 group-hover:text-gray-900 transition-colors">{skill.name}</span>
              </div>
              <div className="flex gap-2">
                {[...Array(10)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + (i * 0.05), type: 'spring', stiffness: 300 }}
                    className={`skill-dot ${i < skill.level ? skill.color : 'bg-gray-200'} ${i < skill.level ? 'shadow-sm opacity-90' : 'opacity-50'}`}
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>

  );
}

