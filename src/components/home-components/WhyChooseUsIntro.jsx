import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function HomeWhyChooseUsIntro() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse paths to structured tilt values
  const rotateX = useTransform(y, [-200, 200], [10, -10]);
  const rotateY = useTransform(x, [-200, 200], [-10, 10]);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.5 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const highlightAdvantanges = [
    "Healthcare-focused specialization",
    "Premium quality fabrics",
    "Superior comfort and durability",
    "Compliance-driven manufacturing"
  ];

  return (
    <section className="relative w-full bg-white text-[#031273] font-sans overflow-x-hidden antialiased py-24 md:py-32 border-t border-gray-100 z-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* =========================================================================
            LEFT COLUMN: TYPOGRAPHIC IDENTITY BLOCK
            ========================================================================= */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block">
              Value Proposition
            </span>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#031273] leading-none">
              Excellence You <br />Can Depend On
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed">
            Unlike general textile manufacturers, Lakshaka Tex LLP focuses specifically on medical healthcare and life sciences apparel. This specialization allows us to understand the unique challenges of healthcare environments and develop products that address real-world needs.
          </p>

          <div className="pt-4">
            <Link 
              to="/whychooseus"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-transparent border-2 border-[#031273] text-[#031273] font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#f45e2e] hover:border-[#f45e2e] hover:text-white group"
            >
              Discover The Advantage
              <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200 ml-2">→</span>
            </Link>
          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: INTERACTIVE 3D LAYERED CANVAS MASK
            ========================================================================= */}
        <div className="lg:col-span-7 perspective-[1000px] w-full flex justify-center lg:justify-end">
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: rotateXSpring,
              rotateY: rotateYSpring,
              transformStyle: "preserve-3d",
            }}
            className="w-full max-w-xl bg-[#031273] text-white p-8 sm:p-12 relative overflow-hidden shadow-2xl group"
          >
            {/* Top Linear Highlight Strip */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#f45e2e] to-[#F9A825]" />
            
            {/* Background Structural Identification Glyph */}
            <div className="absolute -bottom-10 -right-6 text-[11rem] font-bold text-white/[0.015] select-none pointer-events-none font-sans">
              CORE
            </div>

            <div className="space-y-8 relative z-10">
              <div className="flex justify-between items-center" style={{ transform: "translateZ(30px)" }}>
              </div>
              {/* Staggered Horizontal Row Tracks with internal Depth translation */}
              <div className="space-y-4 border-t border-white/10 pt-6" style={{ transform: "translateZ(50px)" }}>
                {highlightAdvantanges.map((advantage, i) => (
                  <div 
                    key={i} 
                    className="flex items-center gap-4 py-3 border-b border-white/5 group/row transition-colors duration-200"
                  >
                    <span className="text-xs font-mono font-bold text-[#f45e2e] transition-transform duration-300 group-hover/row:translate-x-1">
                      →
                    </span>
                    <p className="text-base font-bold tracking-tight text-white/90 group-hover:text-[#F9A825] transition-colors duration-200">
                      {advantage}
                    </p>
                  </div>
                ))}
              </div>

              <p 
                style={{ transform: "translateZ(40px)" }}
                className="text-xs sm:text-sm text-white/60 font-medium leading-relaxed pt-2"
              >
                Healthcare institutions trust Lakshaka Tex LLP because our products consistently deliver the performance, comfort, and durability required in demanding medical settings.
              </p>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}