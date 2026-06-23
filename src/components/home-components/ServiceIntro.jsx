import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// 3D Kinetic Card Wrapper Component
function Interactive3DCard({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse coordinates to mild, elegant 3D tilt angles
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  // Smooth out spring metrics for cinematic float velocity
  const springConfig = { stiffness: 150, damping: 20, mass: 0.6 };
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

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transformStyle: "preserve-3d",
      }}
      className="bg-white border border-[#031273]/10 p-8 flex flex-col justify-between min-h-[280px] group relative transition-all duration-300 hover:border-[#031273] shadow-sm cursor-pointer"
    >
      {children}
    </motion.div>
  );
}

export default function HomeServicesIntro() {

  const previewSolutions = [
    {
      num: "01",
      title: "Medical Scrubs & Uniforms",
      text: "Designed to provide superior comfort, professional appearance, durability, and strict compliance with global healthcare environment standards."
    },
    {
      num: "02",
      title: "Doctor & Consultant Coats",
      text: "Tailored utilizing premium quality fabrics with precise craftsmanship to maintain perfect hygiene and absolute professional presence."
    },
    {
      num: "03",
      title: "Protective Medical Clothing",
      text: "High-performance specialized solutions developed specifically to support modern environments where worker safety and infection control protocols are essential."
    }
  ];

  return (
    <section className="relative w-full bg-white text-[#031273] font-sans overflow-x-hidden antialiased py-24 md:py-32 border-t border-gray-100 z-20">
      
      {/* 3D PERSPECTIVE GLOBAL FIELD ANCHOR */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
        
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#f45e2e] block">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#031273] leading-none">
            Specialized Textile <br />Solutions
          </h2>
        </div>

        <div className="lg:col-span-6 lg:pl-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-[#031273]/70 font-medium max-w-sm leading-relaxed">
            Lakshaka Tex LLP designs and manufactures premium medical clothing tailored specifically to the demanding ecosystems of healthcare and life sciences.
          </p>
          
          {/* Action Call to Main Services Page */}
          <Link 
            to="/services"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-[#031273] text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#f45e2e] shrink-0 shadow-lg group"
          >
            View All Services
            <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200 ml-2">→</span>
          </Link>
        </div>

      </div>

      {/* =========================================================================
          3D MATRIX CARD WRAPPER STREAM
          ========================================================================= */}
      <div className="max-w-7xl mx-auto px-6 perspective-[1000px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewSolutions.map((solution, idx) => (
            <Interactive3DCard key={idx}>
              
              {/* Top Row Indicators */}
              <div className="flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
              </div>

              {/* Core Content Stack */}
              <div className="mt-16 space-y-4">
                <h3 
                  style={{ transform: "translateZ(50px)" }} 
                  className="text-xl font-black uppercase tracking-tight text-[#031273] group-hover:text-[#031273] transition-colors duration-300"
                >
                  {solution.title}
                </h3>
                <p 
                  style={{ transform: "translateZ(40px)" }} 
                  className="text-sm text-[#031273]/70 font-medium leading-relaxed"
                >
                  {solution.text}
                </p>
              </div>

              {/* Bottom Decorative Inline Flow Element */}
              <div 
                style={{ transform: "translateZ(25px)" }}
                className="w-6 h-[2px] bg-gray-200 group-hover:w-full group-hover:bg-[#F9A825] transition-all duration-500 ease-out mt-8" 
              />

            </Interactive3DCard>
          ))}
        </div>
      </div>

    </section>
  );
}