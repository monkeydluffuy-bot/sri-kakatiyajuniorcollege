import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Trophy, BookOpen, FlaskConical, ClipboardCheck, Sparkles, UserPlus, Users, Stars, GraduationCap } from "lucide-react";
import RoopeshPreviewCard from "./RoopeshPreviewCard";

interface LandingHeroProps {
  setActiveTab: (tab: string) => void;
}

export default function LandingHero({ setActiveTab }: LandingHeroProps) {
  const statistics = [
    { value: "10+", label: "Years Legacy", desc: "Successfully shaping leaders of tomorrow", icon: Trophy, color: "bg-blue-900" },
    { value: "98.4%", label: "Intermediate Pass Selection", desc: "Top board scores in State", icon: Stars, color: "bg-indigo-900" },
    { value: "850+", label: "IIT-JEE & NEET Selections", desc: "Elite coaching academy results", icon: GraduationCap, color: "bg-blue-800" },
    { value: "100%", label: "Scholarship Waiver", desc: "For deserving high-GPA students", icon: Sparkles, color: "bg-emerald-700" }
  ];

  const streams = [
    {
      id: "mpc",
      name: "MPC - Math, Physics, Chemistry",
      popular: true,
      path: "Engineering & Tech",
      desc: "Perfect choice for prospective engineers and scientists. Integrates high-level JEE Mains & Advanced curriculum from former IIT faculty.",
      color: "border-slate-200/50 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/80 hover:border-blue-400 text-blue-950",
      accent: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "bpc",
      name: "BPC - Biology, Physics, Chemistry",
      popular: true,
      path: "Medicine & Life Sciences",
      desc: "Custom syllabus targeting medical school entrance exam (NEET). Powered with comprehensive bio-labs and mock tests.",
      color: "border-slate-200/50 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/80 hover:border-emerald-400 text-slate-950",
      accent: "from-emerald-500/20 to-teal-500/20"
    },
    {
      id: "mec",
      name: "MEC - Math, Economics, Commerce",
      popular: false,
      path: "CA Foundation & Business",
      desc: "Structured for financial engineers, chartered accountancy, and elite business minds with specialized CLAT/CA foundations classes.",
      color: "border-slate-200/50 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/80 hover:border-indigo-400 text-slate-900",
      accent: "from-indigo-500/20 to-purple-500/20"
    },
    {
      id: "cec",
      name: "CEC - Civics, Economics, Commerce",
      popular: false,
      path: "Civil Services & Law",
      desc: "Designed for administrative and legal careers with integrated general studies & analytical debates aligned to IAS/IPS preparatory basics.",
      color: "border-slate-200/50 bg-white/45 backdrop-blur-md shadow-sm hover:bg-white/80 hover:border-slate-400 text-slate-900",
      accent: "from-slate-500/20 to-zinc-500/20"
    }
  ];

  const highlights = [
    {
      title: "Interactive Touchscreen Smart TVs",
      desc: "Upgraded classical lecture galleries with premium 75\" plus audiovisual touchscreen TV interfaces facilitating active high-tech visual explanations.",
      icon: FlaskConical
    },
    {
      title: "Vedantu Integrated JEE-NEET Hub",
      desc: "Direct integration with India's premier Vedantu competitive tutors alongside an experience pool of distinct competitive specialized masters.",
      icon: Users
    },
    {
      title: "Seamless Learning Portal",
      desc: "Full academic tracking, real-time parent-teacher correspondence, and digital homework updates on our state platform.",
      icon: ClipboardCheck
    },
    {
      title: "Holistic Hostels & Cafeterias",
      desc: "Nutritious on-campus catering, robust CCTV defense, and clean separate wings for boys and girls to give students a secure second home.",
      icon: BookOpen
    }
  ];

  return (
    <div className="relative isolate overflow-hidden bg-white pb-16">
      {/* Exquisite aesthetic ambient lighting backgrounds */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-200/20 rounded-full blur-[100px] -z-10 animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-blue-300/10 rounded-full blur-[130px] -z-10" />
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-300 to-indigo-200 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}
        />
      </div>

      {/* Main Hero Header */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Hero Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-4xl xl:text-6xl font-serif leading-tight">
              Empowering Minds for <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-700 bg-clip-text text-transparent">
                Competitive Success.
              </span>
            </h1>
            
            <p className="mt-6 text-sm text-slate-600 leading-relaxed font-normal">
              Founded by Chairman <strong className="text-slate-950 font-bold">Shri Srinivas Garu</strong> and running for over <strong className="text-slate-950">10+ years</strong>, <strong className="text-blue-950 font-semibold">Kakatiya Junior College</strong> in Godavarikhani (near Markandeya Colony) is the premier center for boys and girls. Integrating Telangana state board MPC & BPC with elite JEE & NEET coaching collaborated with <strong className="text-blue-900 font-bold">Vedantu</strong>, we turn standard dreams into state rankings.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: "0 20px 40px -12px rgba(29, 78, 216, 0.4)"
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab("admissions")}
                className="cursor-pointer bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-blue-900/30 shadow-xl relative overflow-hidden group"
                id="hero-counselor-apply"
              >
                <span className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-500 bottom-0" />
                <span className="relative z-10 flex items-center gap-2 text-slate-50">
                  Apply Now
                  <ArrowRight className="h-4 w-4 text-amber-400 group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </motion.button>
              
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  backgroundColor: "#ffffff",
                  boxShadow: "0 12px 24px -10px rgba(15, 23, 42, 0.15)"
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab("parents")}
                className="cursor-pointer border border-blue-900/30 text-blue-950 px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest w-full sm:w-auto inline-flex items-center justify-center bg-white/70 backdrop-blur shadow-sm transition-all duration-300"
                id="hero-lnk-parents"
              >
                Track Attendance & Grades
              </motion.button>
            </div>

            {/* Premium Floated Gold/Blue Badge - Moved down and highly highlighted as a $100k site brand element */}
            <div className="mt-12 flex justify-center lg:justify-start">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="inline-flex cursor-pointer items-center space-x-3.5 rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 px-7 py-4 shadow-2xl shadow-blue-900/25 border border-slate-800/80 relative overflow-hidden group text-white tracking-widest"
                onClick={() => setActiveTab("admissions")}
                id="hero-floating-admissions-logo"
              >
                {/* Neon-glass border shine */}
                <span className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-500 top-0" />
                <span className="absolute inset-x-0 h-[1px] bg-white/10 bottom-0" />
                
                {/* Bigger Glow KJC Label */}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-sans font-black text-xs px-3 py-1 rounded-lg shadow-md uppercase tracking-wider scale-110">KJC</span>
                
                <div className="h-4 w-[1px] bg-slate-800" />
                
                <Sparkles className="h-4.5 w-4.5 text-amber-400 animate-pulse shrink-0" />
                <span className="font-mono text-[11px] font-bold tracking-wider text-slate-100 group-hover:text-amber-300 transition-colors duration-300 uppercase">
                  Admissions Open • 2026-2027
                </span>
                <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1.5 transition-transform duration-300" />
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Right: Interactive 3D Glassmorphic Student Preview */}
          <div className="lg:col-span-5 relative" id="hero-3d-teaser-container">
            <RoopeshPreviewCard />
          </div>

        </div>
      </div>

      {/* College Statistics Metrics Ribbon */}
      <div className="relative border-y border-slate-200/85 bg-white/40 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-8 gap-x-6 md:grid-cols-4">
            {statistics.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  whileHover={{ scale: 1.05, y: -4 }}
                  key={idx} 
                  className="flex flex-col items-center text-center p-5 rounded-xl bg-white border border-gray-100 shadow-xl shadow-slate-900/5 duration-300 relative group overflow-hidden" 
                  id={`stat-${idx}`}
                >
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  <div className={`p-2.5 rounded-lg text-white mb-3 ${stat.color} shadow-md`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="text-3xl font-serif font-extrabold tracking-tight text-blue-950">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] font-bold text-slate-800 uppercase tracking-widest font-mono">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500 leading-normal font-sans">
                    {stat.desc}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Core Intermediate Stream Options with fluid-morphic water-drop entrance and premium glassy transitions */}
      <motion.div 
        id="streams-section"
        initial={{ 
          opacity: 0, 
          y: 25
        }}
        whileInView={{ 
          opacity: 1, 
          y: 0
        }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.6,
          ease: "easeOut"
        }}
        className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 my-12 bg-gradient-to-br from-slate-500/5 via-blue-50/10 to-slate-900/5 backdrop-blur-xl border border-slate-950/10 shadow-[0_32px_64px_-24px_rgba(30,41,59,0.1)] relative"
      >
        {/* Abstract organic glass shimmer inside the container */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent rounded-3xl pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[10px] uppercase tracking-widest font-extrabold font-mono text-blue-900 bg-blue-100/60 backdrop-blur px-4 py-1.5 rounded-full border border-blue-200/50"
          >
            Stream Selections
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 font-serif"
          >
            Choose Your Board & Career Path
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-slate-500 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed"
          >
            We feature a selective spectrum of state intermediate groupings aligned to specialized elite coaching classes for both boys and girls.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
          {streams.map((stream, idx) => {
            let hoverBgGradient = "";
            let hoverShadow = "";
            let accentCircle = "";
            let hoverBorder = "";
            if (stream.id === "mpc") {
              hoverBgGradient = "hover:from-blue-50/95 hover:via-indigo-50/50 hover:to-white/95";
              hoverShadow = "hover:shadow-[0_45px_70px_-15px_rgba(59,130,246,0.18)]";
              hoverBorder = "hover:border-blue-400/65";
              accentCircle = "from-blue-300 via-sky-200 to-indigo-300";
            } else if (stream.id === "bpc") {
              hoverBgGradient = "hover:from-emerald-50/95 hover:via-teal-50/50 hover:to-white/95";
              hoverShadow = "hover:shadow-[0_45px_70px_-15px_rgba(16,185,129,0.18)]";
              hoverBorder = "hover:border-emerald-400/65";
              accentCircle = "from-emerald-300 via-emerald-100 to-teal-300";
            } else if (stream.id === "mec") {
              hoverBgGradient = "hover:from-indigo-50/95 hover:via-purple-50/50 hover:to-white/95";
              hoverShadow = "hover:shadow-[0_45px_70px_-15px_rgba(99,102,241,0.18)]";
              hoverBorder = "hover:border-indigo-400/65";
              accentCircle = "from-indigo-300 via-indigo-100 to-purple-300";
            } else if (stream.id === "cec") {
              hoverBgGradient = "hover:from-amber-50/95 hover:via-rose-50/50 hover:to-white/95";
              hoverShadow = "hover:shadow-[0_45px_70px_-15px_rgba(245,158,11,0.18)]";
              hoverBorder = "hover:border-amber-400/65";
              accentCircle = "from-amber-300 via-amber-100 to-rose-300";
            }

            return (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  type: "spring",
                  stiffness: 155,
                  damping: 18,
                  delay: idx * 0.05 
                }}
                whileHover={{ 
                  scale: 1.13, 
                  y: -18,
                  rotate: idx % 2 === 0 ? 1 : -1
                }}
                whileTap={{ scale: 0.98 }}
                key={stream.id} 
                id={`stream-${stream.id}`}
                className={`flex flex-col justify-between rounded-3xl border border-slate-200/60 bg-white/90 backdrop-blur-sm p-7 shadow-md transition-all duration-300 relative group overflow-hidden cursor-pointer hover:bg-gradient-to-br will-change-transform ${hoverBgGradient} ${hoverBorder} ${hoverShadow}`}
              >
                {/* Dynamic glass color-tint bloom circles inside card - Water Fluid Animations */}
                <div className={`absolute -right-12 -top-12 w-28 h-28 bg-gradient-to-tr ${accentCircle} rounded-full group-hover:scale-[4.8] transition-transform duration-[900ms] cubic-bezier(0.16, 1, 0.3, 1) pointer-events-none opacity-25 group-hover:opacity-40 blur-2xl`} />
                <div className="absolute -left-12 -bottom-12 w-20 h-20 bg-gradient-to-tr from-white to-transparent rounded-full group-hover:scale-[3.5] transition-transform duration-[900ms] cubic-bezier(0.16, 1, 0.3, 1) pointer-events-none opacity-30 blur-xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-blue-950 bg-blue-500/5 border border-blue-950/5 px-2.5 py-1 rounded font-mono transition-colors duration-300">
                      {stream.path}
                    </span>
                    {stream.popular && (
                      <span className="inline-flex items-center rounded-full bg-slate-950 text-white px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-widest font-mono border border-white/20 transition-colors duration-300">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="mt-6 text-lg sm:text-xl font-black text-slate-950 tracking-tight font-serif min-h-[44px] flex items-center leading-snug transition-colors duration-300">
                    {stream.name}
                  </h3>
                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 font-normal transition-colors duration-300">
                    {stream.desc}
                  </p>
                </div>
                
                <div className="mt-8 pt-4 border-t border-slate-950/10 transition-colors duration-300 relative z-10">
                  <button
                    onClick={() => setActiveTab("admissions")}
                    className="cursor-pointer w-full text-left text-xs font-bold text-[#1e3a8a] transition flex items-center justify-between group/btn"
                  >
                    <span className="uppercase tracking-widest font-mono">Select and Apply</span>
                    <div className="inline-flex items-center justify-center">
                      <ArrowRight className="h-4 w-4 text-[#1e3a8a] group-hover/btn:translate-x-3 transition-all duration-300" />
                    </div>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Bento-Inspired Modern Highlights Section */}
      <div className="bg-white py-20 border-t border-gray-150">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            
            <div className="lg:col-span-4">
              <span className="text-[10px] uppercase font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full font-mono">Institutional Edge</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 font-serif leading-tight">
                Empowering Minds for a Brighter Tomorrow.
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Our campuses are built as visual incubation systems. From interactive media, touchscreen ledgers, to specialized separate residential environments, every detail is engineered to ensure peak results.
              </p>
              <div className="mt-8">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveTab("about")}
                  className="cursor-pointer bg-slate-900 hover:bg-slate-950 text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-md"
                  id="bento-more-about"
                >
                  Learn More About Us
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    whileHover={{ scale: 1.025, y: -2 }}
                    key={idx} 
                    className="rounded-2xl bg-slate-50/50 border border-slate-200/70 p-6 shadow-sm hover:shadow-md transition duration-300" 
                    id={`highlight-${idx}`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-900 shadow-sm">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="mt-4 text-sm font-extrabold text-slate-900 font-serif">{item.title}</h3>
                    <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
