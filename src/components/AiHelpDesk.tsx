import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, MessageSquare, Send, Sparkles, AlertCircle, Plus, Minus, User, Computer, Loader2, RefreshCw } from "lucide-react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export default function AiHelpDesk() {
  // Frequently Asked Questions database
  const faqs = [
    {
      q: "What are the standard college session timings at Kakatiya?",
      a: "Our regular classroom sessions run from 08:30 AM to 01:10 PM for primary board lectures, followed by a lunch break, and specialized supervised study hours / EAPCET / JEE / NEET coaching assessments from 02:00 PM to 04:45 PM. This maximizes rankings without burdening children with separate tuition centers.",
    },
    {
      q: "What is the fee bracket for different streams, and are there flexible installments?",
      a: "The tuition fee depends on streams and integrated coaching: CEC/MEC streams range from 65,000 INR to 85,000 INR annually. MPC/BPC streams with advanced IIT-JEE custom prep range from 95,000 INR to 1,20,000 INR annually. Fees can be settled in up to 3 flexible installments during the board session.",
    },
    {
      q: "How does the Merit Scholarship waiver calculation work?",
      a: "Waivers are automatically triggered on the admissions portal based on 10th/SSC percentage scores. Students scoring >= 95% secure 100% full boarding tuition waivers. Scores between 90% and 94.9% get a 50% waiver, and scores from 85% to 89.9% receive a 25% waiver.",
    },
    {
      q: "Does KJC provide separate digital residential hostels?",
      a: "Yes, Kakatiya Junior College hosts top-tier premium residential hostels located adjacent to the Godavarikhani campus, with separate blocks for boys and girls. The hostels are equipped with 24/7 CCTV surveillance, warden supervision, and provide hygienic, fresh, nutritious vegetarian and non-vegetarian meals.",
    },
    {
      q: "How can parents communicate with subject teachers?",
      a: "Parents can immediately log in on the **Parents Portal** (top right on the navigation header) with their pupil's unique registration key (e.g., test keys like 'KJC-2026-001') to see daily remarks. Additionally, official parent-teacher counseling seminars are hosted face-to-face on the first Saturday of each academic month.",
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Chatbot states
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Namaste! I am 'Kakatiya Mitra', your AI counselor for Kakatiya Junior College. Ask me anything about our academic streams (MPC, BPC, MEC, CEC), integrated IIT-JEE/NEET coaching, hostel blocks, bus coordinates, or scholarship discounts!",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat window to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const typedText = inputMessage.trim();
    if (!typedText) return;

    // Append user message
    const updatedMsgs = [...messages, { role: "user" as const, text: typedText }];
    setMessages(updatedMsgs);
    setInputMessage("");
    setChatLoading(true);
    setChatError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: typedText,
          chatHistory: updatedMsgs,
        }),
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setMessages((prev) => [...prev, { role: "model", text: data.text }]);
      } else {
        setChatError(data.error || "Failed to retrieve chatbot reply. Checking proxy links...");
      }
    } catch (err) {
      setChatError("Communications link interrupted. Please try again.");
    } finally {
      setChatLoading(false);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const preloadQuery = (query: string) => {
    setInputMessage(query);
  };

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Help Banner Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-900">SUPPORT DESK</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-serif">
            Frequently Asked Queries & Admissions AI
          </p>
          <p className="mt-3 text-gray-500 text-xs shadow-none">
            Access immediate answers on courses, admissions, hostel quarters, and parental monitoring, or talk to Kakatiya Mitra, our Generative AI assistant.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-sans">
          
          {/* FAQ Accordion Lists - Left 5 Columns */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-6 font-serif">
              <HelpCircle className="h-5 w-5 text-blue-900" />
              <span>Standard Question Matrix</span>
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rounded border border-gray-200 bg-white p-4 transition-all duration-300">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="cursor-pointer w-full text-left flex items-center justify-between text-xs font-bold text-slate-850 gap-2 min-h-[44px]"
                      id={`faq-btn-${idx}`}
                    >
                      <span className="font-serif">{faq.q}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-blue-900" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-gray-400" />
                      )}
                    </button>
                    
                    {isOpen && (
                      <p className="mt-3 text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-3 animate-fade-in font-sans">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Helper Tips */}
            <div className="rounded border border-gray-200 bg-white p-5 mt-6 text-xs">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider font-mono">Need Urgent Human Counseling?</h4>
              <p className="text-gray-500 leading-normal mt-1.5 font-sans">
                Our board advisors are available for secure virtual Zoom/Microsoft Teams parent alignment calls or face-to-face walkthroughs of laboratory buildings.
              </p>
              <div className="mt-3 font-semibold text-blue-900">
                Call Admission Desk: +91-44023-908842
              </div>
            </div>
          </div>

          {/* Interactive Chat Bot Area - Right 7 Columns */}
          <div className="lg:col-span-7 bg-white rounded border border-gray-255 p-4 sm:p-6 flex flex-col h-[550px] shadow-sm" id="ai-chatbox-widget">
            
            {/* Chatbot Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="h-9 w-9 rounded bg-blue-900 text-white flex items-center justify-center font-bold">
                  KM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 font-serif">
                    <span>Kakatiya Mitra</span>
                    <span className="inline-flex items-center rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold text-blue-900 uppercase tracking-wider">
                      <Sparkles className="h-2.5 w-2.5 mr-0.5" />
                      <span>Counselor Bot</span>
                    </span>
                  </h4>
                  <p className="text-[10px] text-gray-400 font-mono">Powered by server-side Gemini 2.5 Flash</p>
                </div>
              </div>

              <button 
                onClick={() => setMessages([
                  { role: "model", text: "Namaste! I am 'Kakatiya Mitra'. How can I help you today? Ask about board Streams, Hostel guidelines, transportations, or SSC Scholarships!" }
                ])}
                className="cursor-pointer inline-flex items-center gap-1 text-[10px] font-bold text-gray-500 bg-white border border-gray-300 px-2.5 py-1.5 rounded hover:bg-slate-50"
                title="Reset conversation"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Reset AI</span>
              </button>
            </div>

            {/* Chat Messages Feed Block */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs">
              {messages.map((m, idx) => {
                const isModel = m.role === "model";
                return (
                  <div key={idx} className={`flex gap-2.5 ${!isModel ? "flex-row-reverse" : ""}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                      isModel ? "bg-blue-50 text-blue-900" : "bg-blue-950 text-white"
                    }`}>
                      {isModel ? <Computer className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </div>
                    
                    <div className={`rounded p-3.5 max-w-[80%] shadow-sm ${
                      isModel 
                        ? "bg-slate-50 text-slate-900 rounded-tl-none border border-slate-100 leading-normal" 
                        : "bg-blue-900 text-white rounded-tr-none leading-normal"
                    }`}>
                      <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                    </div>
                  </div>
                );
              })}

              {chatLoading && (
                <div className="flex gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                    <Computer className="h-4 w-4" />
                  </div>
                  <div className="rounded p-3.5 bg-slate-50 border border-slate-100 rounded-tl-none text-gray-500 flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-900" />
                    <span className="font-sans text-[11px]">Mitra is drafting guidance advice...</span>
                  </div>
                </div>
              )}

              {chatError && (
                <div className="p-3 rounded bg-red-50 border border-red-100 text-xs text-red-900 flex items-center gap-2 font-sans">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                  <span>{chatError}</span>
                </div>
              )}
              
              <div ref={scrollRef} />
            </div>

            {/* Preset prompt helper suggestions pill bars */}
            <div className="mt-3.5 flex flex-wrap gap-1.5 pb-2 border-b border-gray-200">
              <span className="text-[10px] text-gray-400 font-bold self-center mr-1 uppercase font-mono">Ask:</span>
              {[
                "Hostel facilities?",
                "PCM/IIT JEE hours?",
                "State Board scholarships?",
                "Godavarikhani bus routes?"
              ].map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => preloadQuery(pill)}
                  className="cursor-pointer text-[10px] font-semibold bg-gray-50 text-gray-600 hover:text-blue-900 hover:bg-blue-50 px-2.5 py-1.5 rounded border border-gray-200 transition"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Message input submit form section */}
            <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Ask Kakatiya Mitra (e.g., What are the Hostel facilities?)"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="min-h-[44px] flex-1 rounded border border-gray-200 bg-white px-3.5 text-xs focus:border-blue-900 focus:outline-none"
                disabled={chatLoading}
                required
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="cursor-pointer min-h-[44px] bg-blue-900 text-white font-bold text-xs px-4.5 rounded hover:bg-blue-950 flex items-center justify-center disabled:opacity-50 transition"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
