import React, { useState } from "react";
import { GraduationCap, Calendar, UserCheck, AlertTriangle, MessageSquare, Award, Star, Loader2, ArrowRight, BookOpen, Clock, HeartHandshake } from "lucide-react";
import { StudentRecord } from "../types";

export default function ParentDashboard() {
  const [studentId, setStudentId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentRecord | null>(null);

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStudent(null);

    const checkId = studentId.trim();
    if (!checkId) {
      setError("Please input a valid Student Registration ID.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/parents/track/${encodeURIComponent(checkId)}`);
      const resData = await response.json();

      if (response.ok && resData.success) {
        setStudent(resData.data);
      } else {
        setError(resData.message || `No Student record found for "${checkId}".`);
      }
    } catch (err) {
      setError("Communication failed. Please check server state.");
    } finally {
      setLoading(false);
    }
  };

  // Helper colors for attendance
  const getAttendanceColor = (pct: number) => {
    if (pct >= 90) return { text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", ring: "ring-emerald-500" };
    if (pct >= 75) return { text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", ring: "ring-amber-500" };
    return { text: "text-red-600", bg: "bg-red-50", border: "border-red-100", ring: "ring-red-500" };
  };

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Entrance check */}
        {!student ? (
          <div className="mx-auto max-w-xl bg-white rounded border border-gray-200 p-8 shadow-sm animate-fade-in" id="parent-portal-login">
            <div className="text-center mb-8">
              <div className="mx-auto h-12 w-12 rounded bg-blue-50 text-blue-900 flex items-center justify-center mb-4">
                <UserCheck className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight font-serif">Parent-Teacher tracking portal</h2>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                Enter your student's unique Registration ID to monitor live daily attendance coordinates, academic grades, and direct teacher reviews.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded bg-red-50 border border-red-100 text-red-900 text-xs leading-relaxed font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleTrackSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Student Registration ID *</label>
                <input
                  type="text"
                  placeholder="e.g. KJC-2026-001"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3.5 text-xs focus:border-blue-900 focus:outline-none placeholder:text-gray-400 font-mono font-semibold"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer min-h-[46px] w-full inline-flex items-center justify-center gap-1.5 rounded bg-blue-900 hover:bg-blue-950 py-3 text-sm font-semibold text-white transition disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Synchronizing Secure Portals...</span>
                  </>
                ) : (
                  <>
                    <span>Access Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200 space-y-3.5">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Demo Registration Keys</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button 
                  onClick={() => { setStudentId("KJC-2026-001"); }}
                  className="cursor-pointer rounded bg-slate-50 hover:bg-blue-50/50 border border-gray-250 p-2.5 text-left transition"
                >
                  <p className="font-bold text-[#1e3a8a] font-mono">KJC-2026-001</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Aditya Sharma (MPC)</p>
                </button>
                <button 
                  onClick={() => { setStudentId("KJC-2026-002"); }}
                  className="cursor-pointer rounded bg-slate-50 hover:bg-blue-50/50 border border-gray-250 p-2.5 text-left transition"
                >
                  <p className="font-bold text-[#1e3a8a] font-mono">KJC-2026-002</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">B. Roopesh Madhav (MPC-I)</p>
                </button>
                <button 
                  onClick={() => { setStudentId("KJC-2026-003"); }}
                  className="cursor-pointer rounded bg-slate-50 hover:bg-blue-50/50 border border-gray-255 p-2.5 text-left transition"
                >
                  <p className="font-bold text-[#1e3a8a] font-mono">KJC-2026-003</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Rahul Verma (MEC)</p>
                </button>
                <button 
                  onClick={() => { setStudentId("KJC-2026-004"); }}
                  className="cursor-pointer rounded bg-slate-50 hover:bg-blue-50/50 border border-gray-255 p-2.5 text-left transition"
                >
                  <p className="font-bold text-[#1e3a8a] font-mono">KJC-2026-004</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Divya Teja (CEC)</p>
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Authenticated parent tracker console display
          <div className="space-y-8 animate-fade-in" id="parent-dashboard-authenticated font-sans">
            
            {/* Core Header Banner with Quick Info */}
            <div className="bg-white rounded border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="h-14 w-14 rounded bg-blue-900 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  {student.name.split(" ").map(w => w[0]).join("")}
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h2 className="text-xl font-bold text-slate-900 font-serif">{student.name}</h2>
                    <span className="rounded bg-[#1e3a8a] px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider font-mono">
                      {student.id}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {student.year} • <strong className="text-slate-800">{student.stream} Group</strong> (Telangana Secondary Intermediate Division)
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={() => { setStudent(null); setStudentId(""); }}
                  className="cursor-pointer min-h-[44px] bg-slate-150 text-slate-700 font-semibold text-xs px-4 rounded border border-gray-200 hover:bg-slate-200 transition"
                >
                  Change Student Key
                </button>
              </div>
            </div>

            {/* Quick Metrics KPI Cards block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Metric 1: Attendance Percentage */}
              <div className={`bg-white rounded border p-5 shadow-sm ${getAttendanceColor(student.attendance.percentage).border}`}>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase tracking-widest">Attendance Ratio</span>
                  <Calendar className={`h-5 w-5 ${getAttendanceColor(student.attendance.percentage).text}`} />
                </div>
                <div className="flex items-baseline space-x-1.5">
                  <span className={`text-3xl font-extrabold tracking-tight ${getAttendanceColor(student.attendance.percentage).text}`}>
                    {student.attendance.percentage}%
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 mt-1 font-mono">
                  Attended: {student.attendance.classesAttended} / {student.attendance.totalClasses} periods
                </div>
              </div>

              {/* Metric 2: Academic GPA */}
              <div className="bg-white rounded border border-gray-200 p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase tracking-widest">Academic Grade GPA</span>
                  <Award className="h-5 w-5 text-amber-600" />
                </div>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900 font-serif">
                    {student.performance.gpa}
                  </span>
                  <span className="text-xs text-gray-500 font-medium font-sans">/ 10.0 scale</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-1 font-mono">
                  Equivalent: {student.performance.gpa >= 9.0 ? "Outstanding Merit" : "First-Class Academic Tier"}
                </div>
              </div>

              {/* Metric 3: Missed Classes count */}
              <div className="bg-white rounded border border-gray-200 p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase tracking-widest">Missed Sessions</span>
                  <Clock className="h-5 w-5 text-indigo-500" />
                </div>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900 font-serif">
                    {student.attendance.totalClasses - student.attendance.classesAttended}
                  </span>
                  <span className="text-xs text-gray-500 font-serif">Lectures</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-1 font-mono">
                  Excused leaves verified: {student.attendance.history.filter(h => h.remarks).length} cases
                </div>
              </div>

              {/* Metric 4: Board Clearance Indicator */}
              <div className="bg-white rounded border border-gray-200 p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase tracking-widest">Exam Board Status</span>
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-base font-bold text-emerald-700 uppercase tracking-widest font-mono">
                    {student.attendance.percentage >= 75 ? "Admittable" : "Alert Guard"}
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2 font-mono">
                  Required: minimum 75% Board Standard clearance.
                </div>
              </div>

            </div>

            {/* Critical Notifications Header (Show only if important exist) */}
            {student.notifications.length > 0 && (
              <div className="rounded border border-amber-100 bg-amber-50/50 p-4 space-y-2.5">
                <h3 className="text-xs font-bold uppercase text-amber-800 tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="h-4.5 w-4.5 text-amber-600 animate-pulse" />
                  <span>Administrative Urgent Briefings</span>
                </h3>
                <ul className="text-xs text-amber-900 space-y-1.5">
                  {student.notifications.map((n) => (
                    <li key={n.id} className="flex items-start gap-2">
                       <span className="font-mono font-bold text-[9px] bg-amber-200/80 px-1 py-0.5 rounded text-amber-950 mt-0.5">
                        {n.date}
                      </span>
                      <span className={n.important ? "font-semibold" : ""}>{n.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Main Section Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Performance Indicators & Grades - Column 1 & 2 */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Grades Chart Card visual */}
                <div className="bg-white rounded border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 font-serif">
                    <BookOpen className="h-5 w-5 text-blue-900" />
                    <span>Academic Subjects Marks & Grade Sheets</span>
                  </h3>

                  <div className="space-y-5">
                    {student.performance.subjects.map((sub, idx) => {
                      const scalePercentage = (sub.marks / sub.maxMarks) * 100;
                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-800 font-serif">{sub.name}</span>
                            <span className="text-gray-500">
                              Marks Obtained: <strong className="text-slate-905">{sub.marks}</strong> / {sub.maxMarks}{" "}
                              <span className="ml-2 font-mono font-bold rounded bg-blue-50 px-1.5 py-0.5 text-blue-900 text-[10px] tracking-wider uppercase">
                                {sub.grade}
                              </span>
                            </span>
                          </div>
                          
                          {/* Beautiful Custom visual progress bar gauge */}
                          <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
                            <div 
                              className="h-full rounded bg-gradient-to-r from-blue-900 to-indigo-850 transition-all duration-1000"
                              style={{ width: `${scalePercentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Teacher logs */}
                <div className="bg-white rounded border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
                  <h3 className="text-base font-bold text-slate-950 flex items-center gap-2 font-serif">
                    <MessageSquare className="h-5 w-5 text-blue-900" />
                    <span>Personalized Teacher-Parent logs</span>
                  </h3>

                  <div className="flow-root">
                    <ul className="-mb-8">
                      {student.teacherFeedback.map((fb, idx) => (
                        <li key={idx} className="relative pb-8" id={`feedback-item-${idx}`}>
                          {idx !== student.teacherFeedback.length - 1 && (
                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-100" aria-hidden="true" />
                          )}
                          <div className="relative flex space-x-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-50 text-blue-900">
                              <Star className="h-4 w-4 fill-blue-900 text-blue-900" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between text-xs border-b border-dashed border-gray-150 pb-2 mb-2">
                                <div>
                                  <span className="font-bold text-slate-900 font-serif">{fb.teacher}</span>
                                  <span className="text-gray-400"> (HOD {fb.subject})</span>
                                </div>
                                <span className="text-[10px] text-gray-500 font-mono">{fb.date}</span>
                              </div>
                              <p className="text-xs text-gray-600 italic leading-relaxed">
                                "{fb.comment}"
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Attendance logs calendar - Column 3 */}
              <div className="lg:col-span-1 rounded bg-white border border-gray-200 p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 font-serif">
                    <Calendar className="h-5 w-5 text-blue-900" />
                    <span>Daily Attendance Logs</span>
                  </h3>
                  <p className="text-[10px] text-gray-400 mt-1 font-sans">Review the latest recorded classroom entry details</p>
                </div>

                <div className="space-y-4">
                  {student.attendance.history.map((log, idx) => {
                    const isPresent = log.status === "Present";
                    return (
                      <div key={idx} className="rounded border border-gray-200 p-3 bg-slate-50/50 flex flex-col gap-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-gray-505">{log.date}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${
                            isPresent 
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                              : "bg-red-50 text-red-800 border border-red-100"
                          }`}>
                            {log.status}
                          </span>
                        </div>
                        {log.remarks && (
                          <p className="text-[10px] text-gray-500 border-l-2 border-blue-950 pl-2 leading-relaxed">
                            <strong>Note:</strong> {log.remarks}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-gray-200 font-sans">
                  <div className="rounded bg-blue-50/50 p-4 border border-blue-100">
                    <h5 className="text-[11px] font-bold text-blue-900 flex items-center gap-1.5 uppercase mb-1 font-mono tracking-wider">
                      <HeartHandshake className="h-4 w-4 text-blue-800" />
                      <span>Counseling Support</span>
                    </h5>
                    <p className="text-[10px] text-gray-500 leading-normal font-sans">
                      For any special attendance corrections or physical medical-leave submissions, please contact our Godavarikhani campus office helpline directly.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
