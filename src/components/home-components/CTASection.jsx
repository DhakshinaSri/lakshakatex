import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function FinalCTA() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-200, 200], [8, -8]);
  const rotateY = useTransform(x, [-200, 200], [-8, 8]);

  const springConfig = { stiffness: 120, damping: 22, mass: 0.5 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section className="relative w-full bg-white text-[#031273] font-sans py-12 md:py-16 perspective-[1000px] z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: rotateXSpring,
            rotateY: rotateYSpring,
            transformStyle: "preserve-3d",
          }}
          className="w-full bg-[#031273] text-white py-12 px-8 md:px-16 relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-[#031273]"
        >
          {/* Top Border Line */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#f45e2e] via-[#F9A825] to-[#f45e2e]" />
          
          {/* Headline block with depth translation */}
          <div className="space-y-2 text-left" style={{ transform: "translateZ(40px)" }}>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight text-white">
              Ready to Upgrade Your <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-[#F9A825]">
                Apparel Standards?
              </span>
            </h2>
          </div>

          {/* Action Node Container with depth translation */}
          <div style={{ transform: "translateZ(50px)" }} className="w-full md:w-auto shrink-0">
            <Link
              to="/contact"
              className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#f45e2e] text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-white hover:text-[#031273] shadow-md group"
            >
              Connect With Us
              <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200 ml-2">→</span>
            </Link>
          </div>

          {/* Subtle Subtle Identifier Matrix */}
          <div className="absolute -bottom-6 -right-4 text-7xl font-bold text-white/[0.015] select-none pointer-events-none font-sans uppercase">
            LLP
          </div>

        </motion.div>
      </div>
    </section>
  );
}