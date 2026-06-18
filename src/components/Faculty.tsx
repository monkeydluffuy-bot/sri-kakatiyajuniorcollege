import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Award, BookOpen, Star, Mail, Briefcase } from "lucide-react";
import { FacultyMember } from "../types";

export default function Faculty() {
  const [selectedDept, setSelectedDept] = useState<string>("All");

  const faculties: FacultyMember[] = [
    {
      name: "Dr. K. Srinivas Rao",
      role: "HOD, Mathematics (JEE Special - Vedantu Partner)",
      department: "MPC",
      education: "PhD in Applied Calculus, IIT Madras",
      experience: "18+ Years",
      imageSeed: "math-grad",
      bio: "Dr. Rao is a veteran in IIT-JEE Advanced circles. Partnered with Vedantu, he utilizes our high-tech smart touchscreen panels to make vector spaces and calculus extremely visual and understandable.",
    },
    {
      name: "Prof. G. Padma",
      role: "Lead Faculty, Organic Chemistry (State Board Special)",
      department: "MPC",
      education: "MSc in Organic Chemistry, Osmania University",
      experience: "15+ Years",
      imageSeed: "chemist",
      bio: "Prof. Padma oversees state board intermediate chemistry preparation. She simplifies complex reaction mechanisms with mnemonic summaries designed to guarantee perfect board scores.",
    },
    {
      name: "Prof. L. Vasudev",
      role: "Head of Botany Department (NEET/EAPCET Special)",
      department: "BPC",
      education: "MSc in Taxonomy, IISc Bangalore",
      experience: "16+ Years",
      imageSeed: "botany",
      bio: "An authority in Plant-Genetics. Prof. Vasudev leads medical competitive test series, bringing rigorous mock exam strategies that regularly help students achieve 340+ in NEET biology.",
    },
    {
      name: "Dr. K. Aruna",
      role: "Senior Faculty, Zoology (State Board Special)",
      department: "BPC",
      education: "PhD in Animal Biology, AIIMS New Delhi",
      experience: "12+ Years",
      imageSeed: "zoo-doc",
      bio: "Dr. Aruna infuses medical depth into standard Board Zoology sessions. Her crystal-clear anatomical walkthroughs and mock exams keep intermediate results exceptional.",
    },
    {
      name: "Mr. Ramesh Deshmukh",
      role: "Senior Lead, Commerce & Accounts (MEC Core)",
      department: "MEC",
      education: "CA (Chartered Accountant) & MCom",
      experience: "14+ Years",
      imageSeed: "ca-ledger",
      bio: "Mr. Deshmukh organizes general commerce and accounts foundations, keeping students prepared for CA foundation tracks early in their junior college career.",
    },
    {
      name: "Mrs. Sarah Thomas",
      role: "Senior Faculty, Economics (CEC/MEC Core)",
      department: "CEC",
      education: "MA in Economics, Madras School of Economics",
      experience: "10+ Years",
      imageSeed: "eco-board",
      bio: "Mrs. Thomas teaches macroeconomics and modern finance and prepares legal-bound CEC aspirants for outstanding communication and analytical skills.",
    }
  ];

  const departments = ["All", "MPC", "BPC", "MEC", "CEC"];

  const filteredFaculty = selectedDept === "All" 
    ? faculties 
    : faculties.filter((f) => f.department === selectedDept);

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">Our Dual-Faculty System</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-serif">
            Unmatched Academic & Competitive Mentorship
          </p>
          <p className="mt-3 text-slate-500 text-xs leading-relaxed font-sans">
            To prevent over-stressing pupils, we divide our teaching faculty into two distinct, highly synchronized expertise cohorts of over 30+ total permanent lecturers:
          </p>
        </div>

        {/* Dual Faculty Stats Card */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white border border-gray-200 rounded p-6 shadow-sm flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded bg-blue-50 text-[#1e3a8a] flex items-center justify-center font-bold font-mono">
              15+
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-serif">State Board Expert Lecturers</h4>
              <p className="mt-1.5 text-xs text-gray-500 leading-normal">
                Dedicated exclusively to state board intermediate MPC & BPC curriculums. Backed by interactive classroom touch screen smart TVs to make regular board theory lessons vivid and engaging.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded p-6 shadow-sm flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded bg-indigo-50 text-indigo-900 flex items-center justify-center font-bold font-mono">
              15+
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-serif">Competitive Exam Mentors (Vedantu Partner)</h4>
              <p className="mt-1.5 text-xs text-gray-500 leading-normal">
                Our separate, highly experienced team trained strictly for JEE, EAPCET, and NEET. Working in direct digital and physical collaboration with **Vedantu** for engineered national rank prep.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {departments.map((dept) => (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={dept}
              id={`dept-tab-${dept}`}
              onClick={() => setSelectedDept(dept)}
              className={`cursor-pointer px-4.5 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 min-h-[44px] ${
                selectedDept === dept
                  ? "bg-blue-950 text-white shadow-lg shadow-blue-950/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-gray-200"
              }`}
            >
              {dept === "All" ? "All Faculty" : `${dept} Faculty`}
            </motion.button>
          ))}
        </div>

        {/* Faculty Grid with premium Layout transitions */}
        <motion.div 
          layout
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredFaculty.map((fac, idx) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                whileHover={{ scale: 1.02, y: -4, boxShadow: "0 20px 40px rgba(15,23,42,0.06)" }}
                key={fac.name}
                id={`faculty-card-${idx}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between relative overflow-hidden"
              >
                {/* Header: Avatar Gradient and Key Specs */}
                <div>
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-tr from-blue-900 to-indigo-950 shadow-md flex items-center justify-center font-bold text-lg text-white ring-2 ring-blue-50 shrink-0">
                      {fac.name.split(" ").filter(w => !w.includes(".")).map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-950 font-serif leading-snug">{fac.name}</h3>
                      <p className="text-xs text-slate-400 font-medium font-sans mt-0.5">{fac.role}</p>
                      <span className="inline-flex items-center gap-1 mt-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-900">
                        <Star className="h-3 w-3 fill-blue-900 text-blue-900" />
                        <span>{fac.experience} Expertise</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-gray-100 pt-4 font-sans text-xs">
                    <div className="flex items-center gap-2 text-gray-600 leading-normal">
                      <GraduationCap className="h-4 w-4 text-gray-400 shrink-0" />
                      <span className="leading-snug"><strong>Degree:</strong> {fac.education}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase className="h-4 w-4 text-gray-400 shrink-0" />
                      <span><strong>Department Grouping:</strong> {fac.department} Streams</span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-500 leading-relaxed italic font-sans">
                    "{fac.bio}"
                  </p>
                </div>

                {/* Action buttons (Touch targets >= 44px) */}
                <div className="mt-6 pt-4 border-t border-gray-150 flex items-center justify-between">
                  <a 
                    href={`mailto:admissions@kakatiyacollege.edu?subject=Query%20for%20${encodeURIComponent(fac.name)}`}
                    className="cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 hover:text-blue-950 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send direct query</span>
                  </a>
                  <span className="text-[9px] font-mono font-bold uppercase text-slate-300 tracking-widest">
                    KJC BOARD
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Join Kakatiya callout */}
        <div className="mt-16 rounded bg-gradient-to-r from-blue-900 to-indigo-950 p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm border-none">
          <div className="font-sans">
            <h3 className="text-lg font-bold font-serif">Interested in joining our Faculty Board?</h3>
            <p className="text-xs text-blue-200 mt-1 max-w-xl leading-relaxed">
              We recruit former IITians, subject researchers, and certified high school scholars who believe in high academic discipline and real parent metrics transparency.
            </p>
          </div>
          <a
            href="mailto:careers@kakatiyacollege.edu"
            className="cursor-pointer bg-white text-blue-950 font-bold text-xs hover:bg-slate-100 px-5 py-2.5 rounded transition flex items-center justify-center min-h-[44px]"
          >
            Apply for Faculty Post
          </a>
        </div>

      </div>
    </div>
  );
}
