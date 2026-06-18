import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LandingHero from "./components/LandingHero";
import AboutUs from "./components/AboutUs";
import Faculty from "./components/Faculty";
import AdmissionsPortal from "./components/AdmissionsPortal";
import ParentDashboard from "./components/ParentDashboard";
import AiHelpDesk from "./components/AiHelpDesk";
import AdminPortal from "./components/AdminPortal";
import Footer from "./components/Footer";
import CampusInteractiveDock from "./components/CampusInteractiveDock";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, ArrowUp, HelpCircle, PhoneCall, HeartHandshake } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll height to conditionally represent scroll-to-top buttons
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTopClick = async () => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Premium synthesized haptic-like click sound using Web Audio API
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      }
    } catch (err) {
      console.warn("Collegiate click sound failed to synthesize:", err);
    }

    // Tactile vibration haptic trigger
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate(15);
      } catch (err) {
        // Gracefully ignore frame restrictions
      }
    }
  };

  // Quick Action triggers from within specific page zones
  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return <LandingHero setActiveTab={setActiveTab} />;
      case "about":
        return <AboutUs />;
      case "faculty":
        return <Faculty />;
      case "admissions":
        return <AdmissionsPortal />;
      case "parents":
        return <ParentDashboard />;
      case "help":
        return <AiHelpDesk />;
      case "admin":
        return <AdminPortal />;
      default:
        return <LandingHero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800 antialiased font-sans transition-colors duration-300">
      
      {/* Decorative top header line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-900 via-indigo-950 to-blue-900" />

      {/* Main Collegiate Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Primary Dynamic Main Block Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Real-time floating premium campus dashboard */}
      <CampusInteractiveDock />

      {/* Elegant, clean floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={handleScrollTopClick}
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 15 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-40 cursor-pointer h-12 w-12 rounded-full bg-white/80 hover:bg-white text-blue-950 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.18)] border border-slate-900/10 backdrop-blur-md flex items-center justify-center transition-colors duration-300 relative group overflow-hidden"
            title="Scroll to Top"
            id="floating-scroll-top"
          >
            {/* Circular Progress Ring overlay */}
            <svg className="absolute inset-0 h-full w-full rotate-[-90deg] pointer-events-none" viewBox="0 0 48 48">
              {/* Background light track */}
              <circle
                cx="24"
                cy="24"
                r="21"
                className="stroke-slate-900/10 fill-none"
                strokeWidth="2.5"
              />
              {/* Colored progress indication ring */}
              <circle
                cx="24"
                cy="24"
                r="21"
                className="stroke-blue-900 fill-none transition-[stroke-dashoffset] duration-75"
                strokeWidth="2.5"
                strokeDasharray="131.95"
                strokeDashoffset={131.95 - scrollProgress * 131.95}
                strokeLinecap="round"
              />
            </svg>

            {/* Delicate border glow/shimmer glaze */}
            <span className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent opacity-60 pointer-events-none" />
            <ArrowUp className="h-5 w-5 relative z-10 text-blue-950 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Collegiate Footer Links & Addresses */}
      <Footer setActiveTab={setActiveTab} />

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
