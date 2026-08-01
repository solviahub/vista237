import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Experiences from "./pages/Experiences";
import Itineraries from "./pages/Itineraries";
import Planner from "./pages/Planner";
import Hotels from "./pages/Hotels";
import VisaInfo from "./pages/VisaInfo";
import Safety from "./pages/Safety";
import Healthcare from "./pages/Healthcare";
import FAQs from "./pages/FAQs";
import About from "./pages/About";
import Partners from "./pages/Partners";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/kribi" element={<DestinationDetail />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/itineraries" element={<Itineraries />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/visa-travel-info" element={<VisaInfo />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/about" element={<About />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/journal" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
