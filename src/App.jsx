import { HashRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "@/components/common-components/Navbar";
import ScrollToTop from "@/components/common-components/ScrollToTop";
import Footer from "@/components/common-components/Footer";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import MissionVision from "@/pages/MissionVision";
import WhyChooseUs from "@/pages/WhyChooseUs";

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/missionvision" element={<MissionVision />} />
        <Route path="/services" element={<Services />} />
        <Route path="/whychooseus" element={<WhyChooseUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;