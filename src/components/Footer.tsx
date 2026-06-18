import React from "react";
import { GraduationCap, Phone, Mail, MapPin, ExternalLink, Calendar } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-slate-800 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Logo & Info column */}
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("home")}>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-900 text-white font-bold shadow-sm">
                <GraduationCap className="h-5.5 w-5.5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white tracking-tight">KAKATIYA</h4>
                <p className="text-[10px] font-bold text-blue-400 tracking-widest uppercase">JUNIOR COLLEGE</p>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Empowering intermediate school graduates with state ranking expertise, state-of-the-art diagnostic laboratories, and AI admission portals under the Telangana State Board of Intermediate Education.
            </p>
            
            <div className="flex items-center text-xs text-slate-400 bg-slate-800/40 p-2.5 rounded border border-slate-800 max-w-xs font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
              <span>TS-BIE Authority Code: <strong>KJC-52109</strong></span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Academic Menus</h5>
            <ul className="space-y-2 text-xs">
              {["home", "about", "faculty", "admissions", "parents", "help"].map((linkId) => (
                <li key={linkId}>
                  <button
                    onClick={() => {
                      setActiveTab(linkId);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="cursor-pointer text-slate-400 hover:text-white transition text-left"
                  >
                    {linkId === "home" && "Home Dashboard"}
                    {linkId === "about" && "Vision & Core Mission"}
                    {linkId === "faculty" && "Senior Faculty catalog"}
                    {linkId === "admissions" && "Register for Admissions"}
                    {linkId === "parents" && "Integrated Parents Portal"}
                    {linkId === "help" && "FAQ & AI Helper bot"}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Address info */}
          <div>
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Godavarikhani Campus</h5>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-blue-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Near Markandeya Colony, Godavarikhani, Telangana.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <a href="tel:+914023908842" className="hover:text-white transition">
                  +91-44023-908842
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <a href="mailto:admissions@kakatiyacollege.edu" className="hover:text-white transition">
                  admissions@kakatiyacollege.edu
                </a>
              </li>
            </ul>
          </div>

          {/* Student Helpdesk hours & hotline */}
          <div>
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Helpline Hours</h5>
            <div className="bg-slate-800/20 p-4 rounded border border-slate-800 text-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-400 mb-2 font-mono">
                <Calendar className="h-4 w-4" />
                <span>Counseling Timings</span>
              </div>
              <p className="text-slate-400 leading-normal mb-2">
                Monday — Saturday: <br />
                <strong>08:30 AM – 06:15 PM IST</strong>
              </p>
              <p className="text-[10px] text-slate-500 font-sans">
                Sundays: Special Admissions Seminars only. Closed otherwise.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom micro lines */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Kakatiya Junior Educational Institutions. All Rights Registered.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 transition cursor-pointer">Regulatory Guidelines</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition cursor-pointer">Security Code</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition cursor-pointer flex items-center gap-1">
              <span>TS-BIE Web</span> <ExternalLink className="h-3 w-3" />
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
