import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, ShieldCheck, HelpCircle, Menu, X, Landmark, UserCheck, ArrowRight, Sparkles } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Dashboard", icon: Landmark },
    { id: "admissions", label: "Admissions", icon: UserCheck },
    { id: "faculty", label: "Faculty", icon: GraduationCap },
    { id: "about", label: "About Us", icon: ShieldCheck },
    { id: "help", label: "Help Desk", icon: HelpCircle },
    { id: "parents", label: "Parents Portal", icon: GraduationCap },
    { id: "admin", label: "Admin", icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/40 bg-white/60 dark:bg-slate-950/20 backdrop-blur-xl shadow-sm text-slate-900">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand with authentic Glass finish */}
        <motion.div 
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="flex cursor-pointer items-center space-x-3.5"
          onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          id="nav-brand-logo"
        >
          {/* Bigger, colorful, premium brand emblem tag */}
          <div className="flex h-14 px-5 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white font-black text-sm border border-slate-800 shadow-xl shadow-blue-950/20 relative overflow-hidden group">
            {/* Ambient colorful backdrop inside the capsule */}
            <span className="absolute -left-2 -top-2 w-10 h-10 bg-gradient-to-tr from-amber-400 to-rose-500 rounded-full blur-sm opacity-60 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <span className="absolute -right-2 -bottom-2 w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full blur-sm opacity-60 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <span className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-30 pointer-events-none" />
            
            <span className="relative z-10 font-sans tracking-[0.2em] -mr-[0.2em] font-black text-base uppercase text-amber-300 drop-shadow-[0_2px_10px_rgba(251,191,36,0.4)]">KJC</span>
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-950 font-serif leading-tight flex items-center gap-1.5 md:gap-2">
              Kakatiya <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-800 via-indigo-900 to-blue-700 font-sans font-bold text-sm sm:text-base">Junior College</span>
            </h1>
            <p className="text-[10.5px] uppercase tracking-widest text-[#1e3a8a] font-extrabold font-mono leading-none mt-1">
              Godavarikhani • Established 2016
            </p>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-5">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`h-16 flex items-center px-1 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer relative ${
                  isActive
                    ? "text-blue-950 font-extrabold border-b-[3px] border-blue-900"
                    : "text-slate-600 hover:text-blue-900"
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
 
        {/* Quick Action Button */}
        <div className="hidden md:flex items-center">
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 12px 24px -8px rgba(30, 58, 138, 0.4)"
            }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setActiveTab("admissions");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 hover:from-blue-805 hover:to-slate-900 text-white px-5 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-950/20 relative overflow-hidden group shadow-md transition-all duration-300"
            id="nav-btn-apply"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-1.5">
              Apply Now
              <ArrowRight className="h-3.5 w-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform duration-300" />
            </span>
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded p-2 text-slate-800 hover:bg-slate-100 min-h-[44px] min-w-[44px]"
            id="mobile-menu-toggle"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/60 bg-white/95 backdrop-blur-xl px-4 pt-2 pb-6 shadow-2xl animate-fade-in">
          <div className="space-y-1 pt-2">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-mobile-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`flex w-full items-center justify-start rounded px-4 py-3 text-xs font-bold uppercase tracking-wider transition min-h-[44px] ${
                    isActive
                      ? "bg-slate-100 text-blue-900 font-extrabold border border-slate-200"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="pt-4 px-2">
              <button
                onClick={() => {
                  setActiveTab("admissions");
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full inline-flex items-center justify-center bg-slate-900 text-white py-3 text-xs font-bold uppercase tracking-widest rounded"
              >
                Start New Application
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
