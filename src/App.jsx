
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import FAQ from "./Pages/FAQ";
import OurTeam from "./Pages/OurTeam";
import WebsiteDevelopment from "./Pages/WebsiteDevelopment";
import DigitalMarketingServices from "./Pages/DigitalMarketingServices";
import CameraSurveillanceServices from "./Pages/CameraSurveillanceServices";
import AccountingBookkeepingServices from "./Pages/AccountingBookkeepingServices";
import CoworkingSpace from './Pages/CoworkingSpace';
import Courses from './Pages/Courses';
import Contact from './Pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/coworking-space" element={<CoworkingSpace />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/website-development" element={<WebsiteDevelopment />} />
        <Route path="/digital-marketing-services" element={<DigitalMarketingServices />} />
        <Route path="/camera-surveillance-services" element={<CameraSurveillanceServices />} />
        <Route path="/accounting-bookkeeping-services" element={<AccountingBookkeepingServices />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>

      <Footer />
    </>
  );
}

