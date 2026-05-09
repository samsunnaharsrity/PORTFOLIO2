'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';
import Magnetic from './animations/Magnetic';

export default function Contact() {
  const socials = [
    { alt: 'Github', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp2lsq5WRXNW9qdxvascIdIP--GqxtGmelBERb1vcxMDtaCjegjEcHrh7zx8YNHh1Btpn5WG1D5JReiZD4Yp5IsPSUXXUCwzAvRgFxLbRdOB6vIL_CtcVLUdzguD-GUU6OwRSa2nP5FGYcHIEcVJmu2yNOdU5WBE6DylHsADUiHwjG60TCIddFi5spCA6KnbxAbNKBt5aWrvSCENvi6_KedTwR-8sig4mvHorr8U2fI7Dn_tXbXO7YYV2SeoDatnbZX-xwxKchrg', href: '#' },
    { alt: 'Gmail', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQdsix17UZDuR9lqQsB5WbVF-fTlLxsruG_qI6AWisTkbPkujSsD0z5afze_8WjouttnEsr9zdFy8l_7p5k_KHiSrVPKDHfipiQbdQqV2MEI3XYtur7G6-v-oltpgBKpcAI_S0fkpaklH7ZbbxWCq30v93_-n3zIPANz3E16MPDRYRNzwAJrK3xyVj65mapnMAG81PzbOXOWa9TFHligHv3WU2VhAgysN47HHaFoiaivZlAZL2JJxN7vMorZmUq_tAR78Br1pqDA', href: '#' },
    { alt: 'WhatsApp', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhNoDG2bSwbwEuqNvap-LYBkBXFyvbYbGL6xb4piADW1DVKoB2t2pywwfC6afUVUnw3VNDW7BIGCgnovxf8JcmmoMPN7Isp52sbZMmcWXO3WxOrkmS8RDvUC3AsnvidXlHdWPBh4KqPPDJlizm9nMlAMrCrMFPQfxcWSifv-MWmK3j9Oq_UsCal7j7z1kI_Doby0_41FSIfT2EF8OoIPI1KZBeQpHddI7SAJcu80Eiznim2hc6msrsKsu_Sasut0tQKDGYwVINlA', href: '#' },
    { alt: 'LinkedIn', icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZU1KRNI0YyJLGODZBT1ieVrP6DYZn0Kr6pnO5dp3ORR1ad8IlEzgtYONE_NRuYcglI-Jugjt4Qe3AA9Ay2F3fNZ9JrUtJgy8MxYEoQlxSDW1CiN_7LJ9TKuVPBeaAV1wKwLxDHJMSSVsbY1PCSXNDWcgNLYyUo2WyYHNalYmZGUFjLVndkDLVkcmTnLW-Me2CBNwDXEgPxbo_APcrib47I9xSt1LvFwJyCfw6O3-xsmAv3J1GrIB91jsWDrh5Ci3xVXDohpAdAg', href: '#' },
  ];

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto relative" id="contact">
      <div className="ambient-glow bottom-0 left-1/2 -translate-x-1/2 opacity-20" />
      <FadeIn>
        <h2 className="text-5xl font-bold text-center mb-16 text-gray-800">Contact</h2>
      </FadeIn>
      
      <FadeIn delay={0.2}>
        <div className="max-w-2xl mx-auto glass-card rounded-[2rem] p-8 lg:p-12 relative z-10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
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
            <a className="p-4 bg-white rounded-2xl shadow-sm border border-brand-primary/5 hover:border-brand-primary/30 hover:shadow-md transition-all duration-300 group" href={social.href}>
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

