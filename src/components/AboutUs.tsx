import React from "react";
import { Award, BookOpen, Quote, Shield, Sparkles, Building, Target } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      title: "Academic Decorum & Integrity",
      desc: "Establishing rigorous testing ethics and transparent progress metrics to enable actual academic progress.",
      icon: Shield
    },
    {
      title: "Result-Authoritative Coaching",
      desc: "Our daily study hour configurations are targeted specifically towards mastering entrance exams like EAPCET, JEE, and NEET.",
      icon: Award
    },
    {
      title: "Interactive Smart Infrastructure",
      desc: "Upgrading classical teaching blocks with audiovisual displays, smart tablets, and advanced labs.",
      icon: BookOpen
    },
    {
      title: "Deep Student Coaching",
      desc: "Restricting classes to structured counts of approximately 40 pupils to keep micro-support fully absolute.",
      icon: Sparkles
    }
  ];

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title/Banner heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-900">The Kakatiya Legacy</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 font-serif">
            10+ Years of Scholastic Triumph & Competitive Mastery in Godavarikhani
          </p>
          <p className="mt-4 text-gray-500 text-xs leading-relaxed">
            Located near Markandeya Colony in Godavarikhani, Telangana, Kakatiya Junior College has spent over a decade shaping boys and girls into state rankers. We seamlessly integrate intermediate board syllabi with elite coaching for JEE and NEET.
          </p>
        </div>

        {/* Vision & Mission grid block */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded border border-gray-200 bg-white p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="h-10 w-10 rounded bg-blue-900 text-white flex items-center justify-center mb-4">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">Our Mission</h3>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                To offer rigorous MPC and BPC courses with comprehensive competitive coaching. Collaborating with <strong className="text-blue-900 font-bold">Vedantu</strong> for our JEE mainstream, we deploy state-of-the-art interactive touchscreen TV panels to ensure an immersive educational journey for both boys and girls.
              </p>
            </div>
          </div>

          <div className="rounded border border-gray-200 bg-white p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="h-10 w-10 rounded bg-blue-900 text-white flex items-center justify-center mb-4">
                <Building className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">Our Vision</h3>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                To remain Telangana's standard-bearer of coaching-integrated intermediate education by blending 15+ highly regular board faculty with a distinct cohort of 15+ highly specialized experts dedicated exclusively to EAPCET, JEE, and NEET preparation.
              </p>
            </div>
          </div>
        </div>

        {/* President / Principal's Message layout */}
        <div className="mt-20 rounded bg-gradient-to-br from-blue-900 to-indigo-950 p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border-none">
          {/* subtle decoration background */}
          <div className="absolute right-0 bottom-0 opacity-10 font-black text-[200px] pointer-events-none select-none translate-y-20 leading-none">
            KJC
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            
            {/* Quote indicator & Image badge */}
            <div className="lg:col-span-1 flex flex-col items-center text-center lg:text-left lg:items-start border-b lg:border-b-0 lg:border-r border-blue-800 pb-8 lg:pb-0 lg:pr-8">
              <Quote className="h-12 w-12 text-blue-300 mb-6 opacity-85" />
              <div className="h-24 w-24 rounded-full bg-blue-800 p-1 mb-4 flex items-center justify-center font-bold text-2xl text-white">
                S
              </div>
              <h4 className="text-lg font-bold">Shri Srinivas Garu</h4>
              <p className="text-xs text-blue-200 font-semibold uppercase tracking-wider">Chairman & Founder</p>
              <p className="text-[10px] text-blue-300 mt-1">10+ Years of Dedication to Rank Engineering</p>
            </div>

            {/* Address text */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold tracking-tight text-white mb-4 font-serif">
                A Message from the Desk of the Chairman
              </h3>
              <div className="space-y-4 text-xs text-blue-100 leading-relaxed">
                <p>
                  "When we laid the foundation of Kakatiya Junior College over a decade ago here in Godavarikhani, near Markandeya Colony, our vision was to establish an absolute pillar of high-caliber intermediate schooling. We wanted to eliminate the stress of competitive entrance preparation by teaching concepts with passion, not pressure."
                </p>
                <p>
                  "Today, our classrooms are fully equipped with state-of-the-art touchscreen interactive LED/TV panels to make science and mathematics highly visual. In collaboration with **Vedantu**, we bring India's best digital and on-campus competitive curriculum for JEE aspirants. Our boys and girls gain hands-on insights taught by over 15+ Board specialist lecturers and a separate pool of 15+ coaching-exclusive masters."
                </p>
                <p className="font-semibold text-white">
                  "Step into the gates of Kakatiya and let us bridge your intermediate studies with direct entry to the nation's premier medical, engineering, and professional universities."
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Core Pedagogical Values */}
        <div className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="text-lg font-bold text-slate-900 font-serif">Our Core Pedagogical Values</h3>
            <p className="text-xs text-gray-500 mt-1">The four pillars defining Kakatiya's operational ethics.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="rounded bg-white border border-gray-200 p-6 shadow-sm hover:shadow-md transition" id={`value-${idx}`}>
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-50 text-blue-900 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 font-serif">{v.title}</h4>
                  <p className="mt-2 text-xs text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
