import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesPageSection() {
  const expertise = [
    "Medical Scrubs", "Doctor Coats", "Nursing Uniforms", "Hospital Staff Uniforms",
    "Laboratory Coats", "Patient Apparel", "Surgical Clothing", "Protective Medical Garments",
    "Customized Healthcare Uniform Programs", "Healthcare Textile Solutions"
  ];

  const solutions = [
    "Medical Scrubs & Uniforms", "Doctor & Consultant Coats", "Nursing Apparel",
    "Laboratory Garments", "Patient Wear", "Hospital Linen Solutions",
    "Customized Institutional Uniforms", "Protective Medical Clothing", "Branded Healthcare Apparel"
  ];

  // Dynamic spring configs for premium interactive movement
  const slowReveal = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#ffffff] text-[#031273] font-sans selection:bg-[#f45e2e] selection:text-[#ffffff] overflow-x-hidden antialiased">
      
      {/* RAW INDUSTRIAL BACKGROUND CANALS */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* =========================================================================
          SECTION 1: WHAT WE DO (Brutalist Split Header)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-3">
            Core Operations
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#031273] uppercase leading-none">
            Services <br />What We Do
          </h1>
        </div>
        
        <div className="lg:col-span-8 space-y-6 lg:pl-12">
          <p className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-snug text-[#031273]">
            Lakshaka Tex LLP designs, manufactures, and supplies specialized medical clothing and healthcare textile products that meet the needs of healthcare and life sciences organizations.
          </p>
          <div className="h-[1px] w-full bg-gray-100 my-6" />
          <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed max-w-3xl">
            Our solutions are developed to support healthcare environments where safety, hygiene, durability, and comfort are essential.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: OUR EXPERTISE (Kinetic Micro-Tag Horizon Cloud)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-b border-gray-100 bg-gray-50/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-3">
            <h2 className="text-xl font-black uppercase tracking-tight text-[#031273] mt-2">
              Our Expertise
            </h2>
          </div>

          <div className="lg:col-span-9 flex flex-wrap gap-3">
            {expertise.map((item, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.03, color: '#f45e2e', borderColor: '#f45e2e' }}
                className="inline-block px-5 py-3 border border-[#031273]/10 bg-white text-sm font-semibold tracking-tight transition-all duration-200 cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INDUSTRIES WE SERVE (Tri-Axis Asymmetric Columns)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 space-y-16">
        <div>
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block mb-2">
            Target Ecosystems
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#031273]">
            Industries We Serve
          </h2>
        </div>

        {/* Multi-Track Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start">
          
          {/* Column A: Medical Healthcare */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowReveal} className="space-y-6">
            <div className="border-b-2 border-[#031273] pb-2">
              <h3 className="text-lg font-black uppercase tracking-wider text-[#031273]">Medical Healthcare</h3>
            </div>
            <ul className="space-y-3 text-base text-[#031273]/80 font-semibold tracking-tight">
              {["Hospitals", "Multi-Specialty Clinics", "Diagnostic Centers", "Day Care Centers", "Nursing Homes"].map((li, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f45e2e]" />
                  {li}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column B: Life Sciences */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowReveal} className="space-y-6 md:mt-8">
            <div className="border-b-2 border-[#f45e2e] pb-2">
              <h3 className="text-lg font-black uppercase tracking-wider text-[#f45e2e]">Life Sciences</h3>
            </div>
            <ul className="space-y-3 text-base text-[#031273]/80 font-semibold tracking-tight">
              {["Pharmaceutical Companies", "Biotechnology Organizations", "Research Institutions", "Clinical Research Facilities", "Laboratory Networks"].map((li, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F9A825]" />
                  {li}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column C: Allied Healthcare */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slowReveal} className="space-y-6 md:mt-16">
            <div className="border-b-2 border-[#F9A825] pb-2">
              <h3 className="text-lg font-black uppercase tracking-wider text-[#F9A825]">Allied Healthcare</h3>
            </div>
            <ul className="space-y-3 text-base text-[#031273]/80 font-semibold tracking-tight">
              {["Dental Clinics", "Veterinary Hospitals", "Rehabilitation Centers", "Healthcare Education Institutions"].map((li, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#031273]" />
                  {li}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: SOLUTIONS WE DELIVER (Z-Axis Horizon Cross-Reveal Grid)
          ========================================================================= */}
      <section className="relative z-10 w-full bg-gray-50 border-t border-b border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#031273] leading-none">
              Solutions <br />We Deliver
            </h2>
            <p className="text-sm text-[#031273]/70 font-medium leading-normal mt-6 max-w-xs">
              Each solution is designed to provide superior comfort, professional appearance, durability, and compliance with healthcare standards.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200">
            {solutions.map((item, index) => (
              <div 
                key={index} 
                className="bg-white p-8 flex flex-col justify-between group hover:bg-[#031273] hover:text-white transition-all duration-300 ease-out cursor-default"
              >
                <span className="text-xs font-mono font-bold text-gray-400 group-hover:text-[#F9A825] transition-colors duration-300">
                  0{index + 1}.
                </span>
                <h3 className="text-lg font-bold tracking-tight uppercase mt-12 transition-transform duration-300 group-hover:translate-x-2">
                  {item}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMPREHENSIVE OUTRO (Industrial Structural Banner Frame)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        <div className="w-full bg-[#031273] text-white p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col md:flex-row gap-12 md:gap-8 items-start justify-between">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#f45e2e] via-[#F9A825] to-[#031273]" />

          <div className="max-w-md space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-none">
              Comprehensive <br />
              Healthcare Textile <br />
              Solutions
            </h2>
          </div>

          <div className="max-w-2xl text-base sm:text-lg text-white/90 font-normal leading-relaxed md:pt-8">
            <p>
              From design consultation and fabric selection to manufacturing and supply, Lakshaka Tex LLP provides complete healthcare apparel solutions tailored to the unique needs of medical institutions and life sciences organizations.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}