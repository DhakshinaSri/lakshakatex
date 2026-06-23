import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BgImg from "@/assets/bgimg4.jpg";

export default function KineticPremiumHome() {
  const section2Ref = useRef(null);

  // Kinetic presentation triggers for Hero Section
  const textReveal = {
    hidden: { opacity: 0, y: "100%" },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const lineExtend = {
    hidden: { width: 0 },
    visible: { 
      width: "100%", 
      transition: { duration: 1.2, ease: "easeInOut" } 
    }
  };

  // 3D Scroll Parallax Setup for Section 2 Background Image
  const { scrollYProgress } = useScroll({
    target: section2Ref,
    offset: ["start end", "end start"]
  });
  
  // Controls the subtle continuous background shift for the image
  const bgTranslateY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Interactive Content Switch State for Section 3/4
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main className="relative min-h-screen bg-white text-[#031273] font-sans overflow-x-hidden antialiased">
      
      {/* BACKGROUND RAW COORDINATES */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* ======================================================================
          SECTION 1: THE MONOLITH INDUSTRIAL HEADER (Sticky Container Base)
          ====================================================================== */}
      <section className="sticky top-0 min-h-[70vh] flex items-center max-w-7xl mx-auto px-4 sm:px-8 md:px-12 z-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          
          <div className="lg:col-span-3 flex items-center gap-4 border-b border-gray-100 pb-4 lg:border-none">
            <span className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-[#f45e2e]">
              LAKSHAKA TEX LLP
            </span>
          </div>

          <div className="lg:col-span-9 space-y-6">
            <div className="overflow-hidden">
              <motion.h1 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={textReveal}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-black tracking-tight leading-[0.95] uppercase"
              >
                Protecting Healthcare <br />
                <span className="text-transparent bg-clip-text bg-[#F9A825]">
                  Professionals Through
                </span> <br />
                Innovative Medical Apparel
              </motion.h1>
            </div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={lineExtend}
              className="h-[1px] bg-[#031273]/20" 
            />
          </div>
        </div>
      </section>

      {/* CONTAINER TO CAPTURE OVERLAPPING FLOW (Elevated Layering System) */}
      <div className="relative z-20 shadow-[0_-30px_50px_rgba(0,0,0,0.04)] bg-white rounded-t-[32px] sm:rounded-t-[48px]">
        
        {/* ======================================================================
            SECTION 2: CINEMATIC VISUAL HORIZON CANVAS (Stacks Over Section 1)
            ====================================================================== */}
        <section 
          ref={section2Ref}
          className="w-full min-h-[60vh] sm:min-h-[70vh] lg:min-h-[75vh] relative flex items-center justify-center overflow-hidden py-12 sm:py-20 md:py-24 rounded-t-[32px] sm:rounded-t-[48px]"
        >
          {/* Parallax Background Container */}
          <motion.div 
            style={{ y: bgTranslateY }}
            className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
          >
            <img 
              src={ BgImg } 
              alt="Lakshaka Tex Industrial Canvas" 
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-[#031273]/30 mix-blend-multiply" />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
          </motion.div>

          {/* Floating Asymmetric Architectural Grid */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            
            {/* Metasystem Header Floating Layer */}
            <div className="lg:col-span-4 flex flex-col justify-start items-start text-white space-y-4 lg:sticky lg:top-8">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white drop-shadow-md max-w-xs leading-tight">
                Specialized Healthcare Textile Manufacturing
              </h2>
            </div>

            {/* Premium Floating Structural Text Canvas Box */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-45px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 p-6 sm:p-10 md:p-16 rounded-[24px] sm:rounded-[32px] bg-white/90 md:bg-white/95 backdrop-blur-md border border-white/20 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-4">
                <p className="text-base sm:text-lg md:text-xl text-[#031273] font-medium leading-normal tracking-tight">
                  Lakshaka Tex LLP is a specialized healthcare textile manufacturing company dedicated to delivering high-performance medical clothing and apparel solutions for the healthcare and life sciences sectors. With a strong commitment to quality, safety, innovation, and reliability, we design and manufacture garments that support the demanding environments of hospitals, clinics, laboratories, pharmaceutical organizations, and research institutions.
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200/40 flex justify-between items-center text-[10px] font-mono text-[#031273]/40 tracking-widest">
                <span className="text-[#031273] font-bold font-sans hidden sm:inline">LAKSHAKA TEX LLP</span>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ======================================================================
            SECTION 3 & 4: KINETIC INTERACTIVE SWITCHBOARD (Tightened Top Spacing)
            ====================================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 relative z-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="flex flex-col space-y-2 border-l border-gray-100 pl-2 lg:pl-0 lg:border-none">
                {[
                  { title: "OUR IDENTITY PURPOSE", subtitle: "Core Understanding" },
                  { title: "STRATEGIC MISSION", subtitle: "Advanced Execution" },
                  { title: "CONTINUOUS INNOVATION", subtitle: "Future Objectives" }
                ].map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className="flex flex-col items-start p-4 rounded-xl text-left transition-all duration-300 relative group overflow-hidden"
                  >
                    {activeTab === idx && (
                      <motion.div layoutId="activeTabGlow" className="absolute inset-0 bg-gray-50 border-l-4 border-[#031273] z-0" />
                    )}
                    
                    <div className="relative z-10 space-y-1">
                      <span className={`text-xs font-bold tracking-wider transition-colors duration-300 ${activeTab === idx ? 'text-[#031273]' : 'text-gray-400 group-hover:text-[#031273]'}`}>
                        {tab.title}
                      </span>
                      <span className="block text-[11px] text-gray-400 font-medium">
                        {tab.subtitle}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 min-h-[45vh] flex flex-col justify-center bg-gray-50/50 rounded-[32px] p-8 sm:p-12 border border-gray-100">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                {activeTab === 0 && (
                  <div className="space-y-6">
                    <p className="text-xl sm:text-2xl md:text-3xl font-black text-[#031273] leading-snug uppercase tracking-tight">
                      At Lakshaka Tex LLP, we understand that medical apparel is more than just a uniform—it is an essential part of healthcare delivery.
                    </p>
                    <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed max-w-2xl border-t border-gray-200/60 pt-6">
                      The clothing worn by healthcare professionals plays a vital role in ensuring comfort, protection, hygiene, professionalism, and confidence throughout their daily responsibilities.
                    </p>
                  </div>
                )}

                {activeTab === 1 && (
                  <div className="space-y-6">
                    <p className="text-xl sm:text-2xl md:text-3xl font-black text-[#031273] leading-snug uppercase tracking-tight">
                      Our mission is to provide healthcare institutions and professionals with premium-quality medical apparel that combines advanced textile technology, superior craftsmanship, and industry-compliant manufacturing standards.
                    </p>
                    <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed max-w-2xl border-t border-gray-200/60 pt-6">
                      Every product we create is designed to enhance performance while meeting the highest expectations for durability, functionality, and wearer comfort.
                    </p>
                  </div>
                )}

                {activeTab === 2 && (
                  <div className="space-y-6">
                    <p className="text-xl sm:text-2xl md:text-3xl font-black text-[#031273] leading-snug uppercase tracking-tight">
                      Through continuous innovation, technical expertise, and a customer-centric approach, we strive to develop healthcare apparel solutions.
                    </p>
                    <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed max-w-2xl border-t border-gray-200/60 pt-6">
                      We empower professionals to focus on what matters most—delivering exceptional patient care and advancing life sciences.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>

          </div>
        </section>
      </div>

    </main>
  );
}