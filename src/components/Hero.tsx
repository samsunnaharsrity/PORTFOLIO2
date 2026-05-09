'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { gsap } from '@/lib/gsap';
import TextReveal from './animations/TextReveal';
import Magnetic from './animations/Magnetic';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(glow1Ref.current, {
        yPercent: 50,
        xPercent: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to(glow2Ref.current, {
        yPercent: -30,
        xPercent: 20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 px-8 overflow-hidden bg-gradient-to-br from-[#fdfbff] via-[#fff5f8] to-[#f8f7ff]" id="home">
      <div ref={glow1Ref} className="ambient-glow -top-40 -left-40 opacity-40" />
      <div ref={glow2Ref} className="ambient-glow top-1/2 -right-40 opacity-30" />
      
      {/* Animated Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8F87F110_1px,transparent_1px),linear-gradient(to_bottom,#8F87F110_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Hero Content */}
        <div>
          <TextReveal 
            text="Hi, I'm Samsun" 
            className="text-6xl lg:text-7xl font-extrabold mb-4 text-gray-800" 
          />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl lg:text-5xl font-bold gradient-text mb-8"
          >
            Full stack developer
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed font-medium"
          >
            Crafting modern, responsive, and user-friendly websites with passion and precision.
          </motion.p>
          <div className="flex flex-wrap items-center gap-6">
            <Magnetic>
              <button className="btn-gradient px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-[0_10px_20px_rgba(143,135,241,0.2)] hover:shadow-[0_15px_30px_rgba(143,135,241,0.3)]">
                Download Resume
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </button>
            </Magnetic>
            <div className="flex items-center gap-4">
              {[
                { alt: 'GitHub', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLcruFhZBUWuBRmQfK6d9-0YSvTkNgGDmSwmLby0IZvBrDydreC5ZhIqeTshFasGbdv7V0c_hwBKrcdjAOU6VH0bB3YWvkjZkFCjFiKR7-iByTLniGbHqh-HSWlnlzyKv99qgsuNkoiZfRf6DZKvsS7WBKbkk7v2LsWUocs-Ekk3xLkyr2WsWK-urX8wRbqAYVhQBlnPYdyLgM6GcwhUjOQ5HEsvd1lNGyz_UUK_fJ5rChN47V7FQ7RD5-IbJ2xjw395HXv8pGlQ' ,
                  link: "https://github.com/samsunnaharsrity"
                },
                { alt: 'LinkedIn', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf_tWOiCFTxrOemP16wx72G8ZgJ_Q47Iz2ouliucVHSXDvaf_z9LH07XwLs1JPZtSfWXmBREMCwNZcwAjmpWGijKpNmVyhnSkhi8XSXN_asWrYmg3dL1VnBThE1Zqb8rjKjNoC8PA6vR9vFAqXjbDiTby1rkEoE0sHfr3CQdWo5QrusF9ZqHrOZw7qtEsxIe_yhZsXrGtKajxyOUK_UVZDNDwZPrPDRrwLEdniTwdvJKcWGYj6uskMhipJWJFS18G5-DecRlphkw' },
                // { alt: 'Medium', src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDk4WGt8EbONDPKy4ngLOsoZeNnLr3OjLiJMY7iYY0imAe-bN69ZbuzhPiRGWPHb5cEkFC7BCzODBvw26IB5SWRJe-KF5bm_sAlArEzvpyKGT0N787tyId4mVlrRiniOYuww8hmZXtyaDSv5p0s9n1VwDqimlI72JFqBqLCR35ALcO8pmVpJvA533oK0qxVZ77W9ONztUj8AcfGiiuzvOjXXZcVe8LK3a6gtBlGAqE402n7qY3rj8g18tPv0-JOgscRb9ZSXNJhcQ' },
              ].map((social, idx) => (
                <Magnetic key={idx}>
                  <a className="text-gray-400 hover:text-brand-primary transition-all duration-300" href="#">
                    <Image alt={social.alt} width={24} height={24} src={social.src} className="hover:scale-125 transition-transform" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
        {/* Hero Image */}
        <div className="relative flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]"
          >
            {/* Floating Icons */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 left-0 bg-white/80 p-2 rounded-2xl shadow-lg border border-brand-primary/10 z-10 backdrop-blur-sm"
            >
              <Image alt="Node" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlgyYwEXtGGbLET1nrrZbOBTrAiLGtY_X7r-EC8bpUns3Z1hkWB8caxQsLZVh9xOnoF4D-sXb-Pxf_XGU7Uy3P63V3QftzKYf7HlRpVxpMTsLSd1wvJua6Sh1UYF64fgi3mTTzAXyEbDT1Ca2oyobO-Rfcoo7E9E1tm29CbHaE3cjKOb3IlBdU_GTeSOWMXthhS4iAwT3fQdsHDSnfM81p38aLiNMSPcCrzaat_3CCRNiRNXa8DhIFB27lGpjy6qVspELVoPwvwA" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-10 -right-4 bg-white/80 p-2 rounded-2xl shadow-lg border border-brand-primary/10 z-10 backdrop-blur-sm"
            >
              <Image alt="HTML5" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXKWAPz1YGKLiCdagamLnlKu5kqQomIiZMLp6JRwVBRT4Z4pX_Go0V-lFDJDacDrBqPntmE5ILUUG9glKW674LPsjCUz6DL_Zh5inAbLOln5KxrLXmrzXI4LuSgjZac114kw4Pdj4WA3d43Uwvc-ohrOIHOjHicAlxO9lE3KoNHoPxQ-K846kNVJWxnnMoXESvm0OTu2iOXIlJyVajr5K78GTqwObglOBk1N6WFAI0-nW2wJmiuH57Fvp1kCnaIzF1pMNvHyzhKQ" />
            </motion.div>
            <motion.div 
              animate={{ x: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 right-10 bg-white/80 p-2 rounded-2xl shadow-lg border border-brand-primary/10 z-10 backdrop-blur-sm"
            >
              <Image alt="React" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuACITLITKGL2yMRztHTFNEiqFNr5QSjPbrYeDiiCqfOD20SK64U6jUrvRk73I3wkMU7zq_Wl_Oez4cVyVQmzhmOEheZ85r_zbuv2IQQLCv-k39srlelxSk-iJv5yJ2eh0LyRqrmORNJ9QaRCt8U1YRLT_SAWx37PWC4sqiztvWNWqKaR7Z-Kq2oIvs1lIagjrXatVayc_WozZJQTANOfSCimmOdqzPw7IfjADy4L0Xc05vPwT78q6Fga2KeUL0t_SykZi7V9KSBiw" />
            </motion.div>
            
            <div className="w-full h-full rounded-full overflow-hidden border-[8px] border-brand-accent/20 profile-glow relative">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[3px] border-dashed border-brand-primary/20 rounded-full"
              />

              {/* main img */}
              <Image 
                alt="Samsun Working" 
                width={400} 
                height={400} 
                className="w-full h-full object-cover transition duration-700 scale-110 hover:scale-100" 
                src="https://lh3.googleusercontent.com/aida/ADBb0uj2wOvkQhi6ksIDun4xEm8t999tXZHC9ej4jivELeYmYpBMX0qMYC8_Er6ucTCD6GWvScj8QZ5I5jtcr1KgWzeqiHWV3YqI7TevKMLmwFhxKiqo8ubfN1S7nqbtEVuALy_bF8jOq4d9RlJoumy8wQgEIR7jNhd5sXM0-gwY-257-3Mjy16iVfEgDbUaZ0-wCBYOjY7dcDMf7HWbspxn-GKux_xsWyzIdgyau7NZ-QjpqzR1Q8lqGwWNQBzabC9wslqfBT1C00oY" 
                style={{ objectPosition: '50% 10%' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
