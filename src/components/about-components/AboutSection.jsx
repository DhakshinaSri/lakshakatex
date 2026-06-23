import React from 'react';
import { motion } from 'framer-motion';

export default function AboutPageSection() {
  return (
    <div className="relative min-h-screen w-full bg-[#ffffff] text-[#031273] font-sans selection:bg-[#f45e2e] selection:text-[#ffffff] overflow-x-hidden antialiased">
      
      {/* RAW INDUSTRIAL BACKGROUND LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[radial-gradient(#031273_1px,transparent_1px)] [background-size:32px_32px]" />

      {/* =========================================================================
          SECTION 1: UNIFIED KINETIC MONOLITH (Welcome & Who We Are Combined)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Deep Institutional Canvas Box (Welcome Text) */}
        <div className="lg:col-span-6 bg-[#031273] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#F9A825] opacity-20 rounded-bl-full pointer-events-none" />
          
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase leading-none">
              Welcome to <br />
              <span className="text-[#F9A825]">Lakshaka Tex LLP</span>
            </h1>
            <p className="text-base sm:text-lg text-white/90 font-medium leading-relaxed">
              Welcome to Lakshaka Tex LLP, a specialized manufacturer of high-performance medical apparel and textile solutions designed exclusively for the healthcare and life sciences sectors. We are committed to supporting healthcare professionals, hospitals, laboratories, research institutions, and medical organizations with garments that prioritize safety, comfort, functionality, and regulatory compliance.
            </p>
          </div>

          <p className="text-sm text-white/60 font-mono tracking-widest mt-12 pt-6 border-t border-white/10 uppercase">
            Our products are designed to meet the demanding environments of modern healthcare, ensuring that professionals can perform their critical responsibilities with confidence and comfort.
          </p>
        </div>

        {/* Right Column: Clean Industrial Typography Stack (Who We Are) */}
        <div className="lg:col-span-6 flex flex-col justify-center lg:pl-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tighter text-[#031273] uppercase leading-none">
              Who We Are
            </h2>
          </div>

          <div className="space-y-6 text-base sm:text-lg text-[#031273]/80 font-medium leading-relaxed">
            <p className="text-[#031273] font-bold text-xl sm:text-2xl tracking-tight leading-snug">
              Lakshaka Tex LLP is a healthcare-focused textile manufacturing company dedicated to developing and delivering premium-quality medical clothing and specialized textile solutions.
            </p>
            <p>
              We understand the unique challenges faced by healthcare professionals and institutions, and we create products that help maintain hygiene, protection, durability, and professional standards.
            </p>
            <p className="pt-4 border-t border-gray-100">
              Through innovation, precision manufacturing, and strict quality control, we provide dependable textile solutions that support patient care, laboratory operations, and healthcare excellence.
            </p>
          </div>
        </div>

      </section>

      {/* =========================================================================
          SECTION 2: HORIZONTAL TYPOGRAPHIC SHIFT (About Lakshaka Tex LLP)
          ========================================================================= */}
      <section className="relative z-10 w-full bg-gray-50/60 border-t border-b border-gray-100 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 gap-12">
          
          {/* Flat Horizontal Header Track */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#031273]/10 pb-4">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#031273]">
              About Lakshaka Tex LLP
            </h2>
          </div>

          {/* Layered Horizontal Paragraph Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <p className="lg:col-span-7 text-xl sm:text-xl lg:text-2xl font-bold tracking-tight text-[#031273] leading-snug uppercase">
              At Lakshaka Tex LLP, we believe that medical apparel is more than a uniform—it is an essential component of healthcare delivery. Every garment we manufacture is designed to enhance workplace safety, professional appearance, wearer comfort, and operational efficiency.
            </p>
            
            <div className="lg:col-span-5 space-y-4 lg:pl-8 border-t lg:border-t-0 lg:border-l border-gray-200 pt-6 lg:pt-0">
              <p className="text-base text-[#031273]/80 font-medium leading-relaxed">
                Our expertise spans healthcare uniforms, medical scrubs, laboratory apparel, patient garments, protective clothing, and customized textile solutions tailored to the needs of healthcare and life sciences organizations.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ARCHITECTURAL MATRIX SPLIT (Building Excellence)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Clean Isolated Statement Core */}
          <div className="lg:col-span-5 border-l-4 border-[#f45e2e] pl-6 py-2">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#031273] leading-[1.05]">
              Building Excellence <br />
              in Healthcare Textiles
            </h2>
          </div>

          {/* Balanced Double Column Structural Subtext */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-base text-[#031273]/80 font-medium leading-relaxed">
            <div className="space-y-4">
              <div className="h-[1px] w-8 bg-[#031273]" />
              <p>
                Healthcare environments demand the highest standards of quality, hygiene, and reliability. We combine advanced textile technologies, premium materials, and skilled craftsmanship to create products that meet these expectations.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="h-[1px] w-8 bg-[#F9A825]" />
              <p>
                Our commitment to excellence ensures that every product delivers superior comfort, durability, and performance while supporting infection control protocols and workplace safety requirements.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: MAGNETIC CROSS-HORIZON ACCENT (Your Trusted Healthcare Apparel Partner)
          ========================================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32 pt-12">
        <div className="w-full bg-[#031273] text-white p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col md:flex-row gap-12 md:gap-8 items-start justify-between">
          {/* Intense Neon Corner Marker */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#f45e2e] via-[#F9A825] to-[#031273]" />

          <div className="max-w-md space-y-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase leading-none">
              Your Trusted <br />
              Healthcare Apparel <br />
              Partner
            </h2>
          </div>

          <div className="max-w-2xl text-base sm:text-lg text-white/90 font-normal leading-relaxed md:pt-8">
            <p>
              Lakshaka Tex LLP serves as a trusted partner for hospitals, clinics, laboratories, pharmaceutical companies, diagnostic centers, and healthcare institutions. We work closely with our clients to develop customized solutions that address their specific operational requirements while maintaining the highest standards of quality and compliance.
            </p>  
          </div>
        </div>
      </section>

    </div>
  );
}