import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const menus = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Mission & Vision", path: "/missionvision" },
    { name: "Services", path: "/services" },
    { name: "Why Choose Us", path: "/whychooseus" },
    { name: "Contact", path: "/contact" },
  ];

  const coreServices = [
    { name: "Medical Scrubs & Uniforms", path: "/services" },
    { name: "Doctor & Consultant Coats", path: "/services" },
    { name: "Nursing Apparel", path: "/services" },
    { name: "Laboratory Garments", path: "/services" },
    { name: "Patient Wear", path: "/services" },
    { name: "Hospital Linen Solutions", path: "/services" }
  ];

  return (
    <footer className="w-full bg-[#031273] text-white font-sans overflow-hidden relative z-20">
      {/* Top Accent Strip */}
      <div className="w-full h-[3px] bg-gradient-to-r from-[#f45e2e] via-[#F9A825] to-[#031273]" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        {/* =========================================================================
            TOP GRIDS: Brand Columns & Quick Navigation Links
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Column 1: Brand Profile */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-[#F9A825]">
              LAKSHAKA TEX LLP
            </span>
            <p className="text-sm text-white/70 max-w-sm font-medium leading-relaxed">
              Specialized manufacturer of high-performance medical apparel and textile solutions designed exclusively for the healthcare and life sciences sectors.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <ul className="space-y-2.5 text-sm font-medium">
              {menus.map((menu, index) => (
                <li key={index}>
                  <Link 
                    to={menu.path} 
                    className="text-white/80 hover:text-[#F9A825] transition-colors duration-200"
                  >
                    {menu.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Clickable Services */}
          <div className="md:col-span-4 space-y-4">
            <ul className="space-y-2.5 text-sm font-medium">
              {coreServices.map((service, index) => (
                <li key={index} className="truncate">
                  <Link 
                    to={service.path} 
                    className="text-white/80 hover:text-[#F9A825] transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* =========================================================================
            MIDDLE ROW: Unified operational info directly above the divider
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-white/10 items-start">
          
          {/* Location Block */}
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-none border border-white/10 flex items-center justify-center text-[#F9A825] shrink-0">
              <MapPin size={14} />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-white/40 block uppercase tracking-wider">Location</span>
              <p className="text-sm font-bold text-white/90 mt-0.5">Lakshaka Tex LLP, India</p>
            </div>
          </div>

          {/* Communication Block */}
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-none border border-white/10 flex items-center justify-center text-[#F9A825] shrink-0">
              <Mail size={14} />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-white/40 block uppercase tracking-wider">Communication</span>
              <p className="text-sm font-bold text-white/90 mt-0.5 break-all">info@lakshaka.in</p>
            </div>
          </div>

          {/* Hours Block */}
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-none border border-white/10 flex items-center justify-center text-[#F9A825] shrink-0">
              <Clock size={14} />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-white/40 block uppercase tracking-wider">Business Hours</span>
              <p className="text-sm font-bold text-white/90 mt-0.5">Monday – Saturday</p>
              <p className="text-xs text-white/60 font-medium">09:00 AM – 06:00 PM</p>
            </div>
          </div>

        </div>

        {/* =========================================================================
            BOTTOM BAR: Divider & Copyright Metrics
            ========================================================================= */}
        <div className="border-t border-white/10 pt-8 mt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-white/40 tracking-wider">
          <p>© {new Date().getFullYear()} LAKSHAKA TEX LLP. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}