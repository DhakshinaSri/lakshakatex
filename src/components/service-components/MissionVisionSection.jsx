import React from 'react';
import { motion } from 'framer-motion';

export default function MissionVision() {
  const pillars = [
    { title: "Quality", detail: "without compromise" },
    { title: "Healthcare-focused", detail: "innovation" },
    { title: "Customer-centric", detail: "solutions" },
    { title: "Long-term", detail: "partnerships" }
  ];

  const principles = [
    "Patient and healthcare worker safety",
    "Product quality and reliability",
    "Continuous innovation",
    "Ethical manufacturing practices",
    "Customer satisfaction",
    "Sustainable operations",
    "Regulatory compliance and industry standards"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#ffffff] text-[#031273] font-sans selection:bg-[#f45e2e] selection:text-[#ffffff] overflow-x-hidden antialiased">
      
      {/* RAW INDUSTRIAL BACKGROUND RECTANGLE FIELDS */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* =========================================================================
          SECTION 1: MISSION & VISION (Asymmetric Kinetic Horizon Split)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16">
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-6">
          Strategic Direction
        </span>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Mission Frame */}
          <div className="lg:col-span-6 bg-gray-50 border border-gray-100 p-8 sm:p-12 flex flex-col justify-between relative group">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-[#f45e2e]" />
            <div className="space-y-4">
              <h1 className="text-3xl font-black uppercase tracking-tight text-[#031273]">Our Mission</h1>
              <p className="text-lg sm:text-xl text-[#031273] font-bold tracking-tight leading-snug pt-2">
                To manufacture and deliver innovative, high-quality medical apparel and healthcare textile solutions that enhance safety, comfort, hygiene, and professional performance for healthcare and life sciences professionals worldwide.
              </p>
            </div>
          </div>

          {/* Vision Frame */}
          <div className="lg:col-span-6 bg-[#031273] text-white p-8 sm:p-12 flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-[#F9A825]" />
            <div className="space-y-4">
              <h2 className="text-3xl font-black uppercase tracking-tight text-[#F9A825]">Our Vision</h2>
              <p className="text-lg sm:text-xl text-white font-medium tracking-tight leading-normal pt-2">
                To become a leading and globally recognized healthcare textile solutions provider known for innovation, quality excellence, customer trust, and a commitment to advancing healthcare standards through specialized medical apparel.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: PURPOSE THAT DRIVES US (Centered Editorial Narrative Typo)
          ========================================================================= */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center border-t border-gray-100">
        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#031273] mb-6">
          Purpose That Drives Us
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-[#031273] font-bold leading-snug tracking-tight max-w-3xl mx-auto">
          Our purpose is to empower healthcare professionals by providing apparel that supports their critical work. We believe that well-designed medical clothing contributes to safety, confidence, comfort, and productivity, ultimately helping healthcare teams focus on what matters most—patient care and scientific advancement.
        </p>
      </section>

      {/* =========================================================================
          SECTION 3: SUCCESS PILLARS (Asymmetric Quad-Axis Border Track Layout)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 space-y-12 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#031273]/10 pb-4">
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#031273]">
            The Foundation of Our Success
          </h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 border border-gray-100"
        >
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              className="bg-white p-8 flex flex-col justify-between min-h-[160px] group transition-colors duration-300 hover:bg-gray-50/50"
            >
              <span className="text-xs font-mono font-bold text-gray-300 group-hover:text-[#f45e2e] transition-colors duration-200">
                0{idx + 1}.
              </span>
              <div className="space-y-1">
                <h4 className="text-xl font-black uppercase tracking-tight text-[#031273]">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#031273]/70 font-mono tracking-wider uppercase">
                  {pillar.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <p className="text-sm font-mono tracking-wide text-[#031273]/60 max-w-prose uppercase">
          These principles guide every product we design and every relationship we build.
        </p>
      </section>

      {/* =========================================================================
          SECTION 4: GUIDING PRINCIPLES (Staggered Horizontal Column Stream)
          ========================================================================= */}
      <section className="relative z-10 w-full bg-gray-50 border-t border-b border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-md mb-16">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-2">
              Operational Code
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#031273]">
              Guiding Principles
            </h2>
            <p className="text-sm text-[#031273]/60 font-medium mt-4">
              We operate with a commitment to:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
            {principles.map((principle, index) => (
              <div key={index} className="flex gap-4 items-start border-l border-gray-200 pl-6 group hover:border-[#031273] transition-colors duration-200">
                <span className="text-xs font-mono font-bold text-[#F9A825] mt-1">
                  [{index + 1}]
                </span>
                <p className="text-base sm:text-lg text-[#031273] font-bold tracking-tight leading-snug">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMMITMENT TO EXCELLENCE (Concluding Manifesto Frame)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-28 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-3">
              Corporate Pledge
            </span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-[#031273] leading-none uppercase">
              Our <br />Commitment <br />to Excellence
            </h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-[#031273] text-white p-8 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-3 h-full bg-[#f45e2e]" />
            
            <p className="text-xl md:text-2xl font-medium leading-relaxed tracking-tight text-white/90">
              Every garment manufactured by Lakshaka Tex LLP undergoes rigorous quality checks to ensure durability, comfort, functionality, and consistency. We are committed to delivering products that meet the expectations of healthcare professionals who rely on them every day.
            </p>

            {/* Behind Structural Canvas Glyph */}
            <div className="absolute -bottom-8 -left-6 text-[10rem] font-bold text-white/[0.015] select-none pointer-events-none font-sans">
              QUALITY
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}