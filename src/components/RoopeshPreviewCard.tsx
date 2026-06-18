import React, { useState } from "react";
import { motion } from "motion/react";
import { Trophy, Star, Phone, MapPin } from "lucide-react";
// @ts-ignore
import roopeshImage from "../assets/images/roopesh_madhav_1781709661475.jpg";

export default function RoopeshPreviewCard() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [previewTab, setPreviewTab] = useState<"grades" | "attendance">("grades");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate relative coordinates from center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Precise tilt ratio
    const rX = -(mouseY / (height || 1)) * 14; 
    const rY = (mouseX / (width || 1)) * 14; 
    
    setRotateX(rX);
    setRotateY(rY);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <div className="relative w-full max-w-sm mx-auto animate-fade-in" id="roopesh-preview-wrapper">
      {/* Ambient premium multi-stop backdrop glow ring */}
      <div className="absolute -inset-2.5 bg-gradient-to-r from-blue-500/15 via-amber-400/15 to-indigo-500/15 rounded-3xl blur-xl opacity-40 select-none pointer-events-none animate-pulse" />

      {/* 3D Physical Tilting Solid Glassmorphic Outer Card wrapped in an elegant auto-float infinite loop */}
      <motion.div
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
          ease: "easeInOut"
        }}
        className="will-change-transform"
      >
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.032 : 1}, ${isHovered ? 1.032 : 1}, 1)`,
            transition: isHovered ? "none" : "transform 0.8s cubic-bezier(0.2, 0.8, 0.25, 1)",
            transformStyle: "preserve-3d"
          }}
          className="relative block w-full bg-slate-900 text-white px-5 py-5 rounded-3xl shadow-2xl border border-slate-800/80 overflow-hidden select-none will-change-transform"
        >
          {/* Metallic dynamic gloss reflecting glare aligned to cursor movement */}
          <div 
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none transition-opacity duration-300"
            style={{
              transform: `translate(${rotateY * 4.5}px, ${-rotateX * 4.5}px) scale(1.6)`,
              mixBlendMode: "overlay",
              opacity: isHovered ? 1 : 0
            }}
          />

          {/* Inner crystal capsule with enhanced glass effect */}
          <div 
            style={{ transform: "translateZ(35px)" }}
            className="rounded-2xl bg-slate-950/80 shadow-inner p-5 border border-white/5 backdrop-blur-xl"
          >
            {/* Header: Label and Premium Switch Toggle with Touch feedback */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold font-mono pointer-events-none flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-ping" />
                STATE TOPPER 2026
              </span>
              
              {/* Premium Pill Switch with click actions */}
              <div className="flex bg-slate-900 p-0.5 rounded-full border border-slate-800">
                <button 
                  onClick={(e) => { e.stopPropagation(); setPreviewTab("grades"); }}
                  className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                    previewTab === "grades" ? "bg-amber-400 text-slate-950 font-bold shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Marks
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setPreviewTab("attendance"); }}
                  className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                    previewTab === "attendance" ? "bg-amber-400 text-slate-950 font-bold shadow-sm" : "text-slate-400 hover:text-white"
                  }`}
                >
                  College
                </button>
              </div>
            </div>

            {/* Profile Bar */}
            <div className="mt-4 flex items-center justify-between border-b border-slate-800 pb-3.5">
              <div className="flex items-center space-x-3">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.91 }}
                  className="h-12 w-12 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-500 overflow-hidden shadow-lg border border-amber-400/40 cursor-pointer relative"
                >
                  <img src={roopeshImage} alt="B. Roopesh Madhav" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                <div>
                  <h4 className="text-sm font-black text-white tracking-tight flex items-center gap-1.5 font-serif">
                    B. Roopesh Madhav
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                  </h4>
                  <p className="text-[11px] text-amber-400 font-mono font-bold leading-none mt-1">HT Direct • 2634100347</p>
                </div>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-amber-400/10 text-amber-400 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest border border-amber-400/20 block">
                  MPC-I
                </span>
                <span className="text-[10px] text-slate-400 font-mono font-bold leading-none mt-1 block">1st Year</span>
              </div>
            </div>

            {/* Content box */}
            <div className="mt-3.5 h-[105px] flex flex-col justify-center">
              {previewTab === "grades" ? (
                <motion.div 
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1.5 text-xs font-bold text-slate-300 font-sans"
                >
                  <div className="flex items-center justify-between bg-slate-900/60 p-1 px-2 rounded-lg border border-slate-800/80">
                    <span className="text-slate-400 font-semibold">Mathematics 1A & 1B</span>
                    <span className="text-amber-400 font-black font-mono">150 / 150</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-900/60 p-1 px-2 rounded-lg border border-slate-800/80">
                    <span className="text-slate-400 font-semibold">Physics & Chemistry</span>
                    <span className="text-amber-400 font-black font-mono">123 / 125</span>
                  </div>
                  <div className="flex items-center justify-between bg-amber-400 text-slate-950 p-1.5 px-3 rounded-lg border border-amber-300 shadow-lg">
                    <span className="font-extrabold text-[12px] tracking-wide uppercase">IPE Grand Score</span>
                    <span className="text-slate-950 font-mono font-bold text-[14px]">468 / 470</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2 text-xs font-bold text-slate-300 font-sans"
                >
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span>Godavarikhani Branch</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span>8008688976, 7901400066</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-slate-800/30">
                    <span className="text-slate-500 font-medium text-[9px] uppercase font-mono tracking-wider">Institution</span>
                    <span className="text-white text-[10px] font-black uppercase font-mono tracking-wider">Sri Kakatiya Junior College</span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Testimonial Panel */}
            <div 
              style={{ transform: "translateZ(15px)" }}
              className="mt-4 rounded-xl bg-gradient-to-r from-blue-950 to-slate-950 p-3.5 text-white border border-blue-900/30 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-8 h-8 bg-amber-400/10 rounded-full blur" />
              <div className="flex items-center space-x-2">
                <Trophy className="h-3.5 w-3.5 text-amber-400 animate-bounce" />
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 font-mono flex items-center gap-1">
                  CONGRATULATIONS! [468 Marks]
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300 leading-relaxed italic font-light font-sans">
                "Your HARD WORK is Your SUCCESS! Keep Shining & ACHIEVE MORE! Sri Kakatiya provides supreme environment."
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
