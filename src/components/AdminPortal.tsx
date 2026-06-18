import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, 
  Lock, 
  User, 
  Check, 
  CheckCircle2, 
  X, 
  Megaphone, 
  UserCheck, 
  RefreshCw, 
  Sliders, 
  Award, 
  Activity, 
  Search, 
  FileText, 
  Mail, 
  Phone, 
  UserPlus, 
  GraduationCap, 
  TrendingUp, 
  Filter,
  Calendar,
  Layers,
  ChevronRight,
  Info
} from "lucide-react";
import { auth, db } from "../lib/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { ApplicationSubmission, StudentRecord } from "../types";

export default function AdminPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  // DB States
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [applications, setApplications] = useState<ApplicationSubmission[]>([]);
  const [syncLoading, setSyncLoading] = useState(false);

  // Search & Filtering States
  const [appSearch, setAppSearch] = useState("");
  const [appFilter, setAppFilter] = useState<"ALL" | "PENDING" | "APPROVED">("ALL");
  const [studentSearch, setStudentSearch] = useState("");
  const [studentStreamFilter, setStudentStreamFilter] = useState<string>("ALL");

  // Selected Item for Detail Overlay
  const [selectedApp, setSelectedApp] = useState<ApplicationSubmission | null>(null);
  
  // Tab control
  const [activeTab, setActiveTab] = useState<"pipeline" | "students" | "broadcast">("pipeline");

  // Edit quick metrics state
  const [editingStudent, setEditingStudent] = useState<string | null>(null);
  const [tempGpa, setTempGpa] = useState("");
  const [tempAttendance, setTempAttendance] = useState("");
  const [tweakLoading, setTweakLoading] = useState(false);

  // Broadcast
  const [broadcastMsg, setBroadcastMsg] = useState("");
  const [broadcastLoading, setBroadcastLoading] = useState(false);
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  // Load Database Metrics
  const loadData = async () => {
    setSyncLoading(true);
    try {
      // Fetch admissions from Firestore securely and sync with backend
      let firestoreApps: any[] = [];
      try {
        const snap = await getDocs(collection(db, "admissions"));
        snap.forEach((docSnap) => {
          firestoreApps.push(docSnap.data());
        });
        
        if (firestoreApps.length > 0) {
          await fetch("/api/admin/admissions/sync", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ admissions: firestoreApps }),
          });
        }
      } catch (fsErr) {
        console.warn("Could not query Firestore documents or synchronize backend:", fsErr);
      }

      const studentsRes = await fetch("/api/admin/students");
      const studentsData = await studentsRes.json();
      
      const appsRes = await fetch("/api/admissions/list");
      const appsData = await appsRes.json();

      if (studentsData.success && appsData.success) {
        setStudents(studentsData.data || []);
        setApplications(appsData.data || []);
      }
    } catch (err) {
      console.error("Failed to query registers from server backend:", err);
    } finally {
      setSyncLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const resData = await response.json();
      if (resData.success) {
        // Sign into Firebase Auth as Admin to satisfy Firestore rules
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (authErr: any) {
          if (authErr?.code === "auth/user-not-found" || authErr?.code === "auth/invalid-credential" || authErr?.message?.includes("invalid-credential") || authErr?.message?.includes("not-found")) {
            try {
              await createUserWithEmailAndPassword(auth, email, password);
            } catch (createErr) {
              console.warn("Could not auto-register Admin to Firebase Auth:", createErr);
            }
          }
        }

        setIsAuthenticated(true);
        setTimeout(() => {
          loadData();
        }, 100);
      } else {
        setLoginError(resData.message || "Invalid administrative credentials.");
      }
    } catch (err) {
      setLoginError("Failed to communicate with authentication gateway.");
    } finally {
      setLoading(false);
    }
  };

  const triggerBroadcast = async (msg: string) => {
    setBroadcastLoading(true);
    setBroadcastSuccess(false);
    try {
      const response = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      const data = await response.json();
      if (data.success) {
        setBroadcastMsg("");
        setBroadcastSuccess(true);
        loadData();
        setTimeout(() => setBroadcastSuccess(false), 4000);
      }
    } catch (e) {
      console.error("Network timeout or broadcast refusal.", e);
    } finally {
      setBroadcastLoading(false);
    }
  };

  const triggerApprove = async (applicationId: string) => {
    try {
      const response = await fetch("/api/admin/admissions/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId }),
      });
      const data = await response.json();
      if (data.success) {
        // Push status update to Firestore persistently
        try {
          const docRef = doc(db, "admissions", applicationId);
          await setDoc(docRef, { status: "Approved & Enrolled" }, { merge: true });
        } catch (fsErr: any) {
          console.warn("Could not replicate status update to Firestore:", fsErr);
        }

        // Close drawer or update selection in place
        if (selectedApp && selectedApp.applicationId === applicationId) {
          setSelectedApp(prev => prev ? { ...prev, status: "Approved & Enrolled" } : null);
        }
        
        loadData();
      }
    } catch (e) {
      console.error("API transmission failure during admittance sequence", e);
    }
  };

  const triggerUpdateGpa = async (studentId: string, gpaValue: string) => {
    setTweakLoading(true);
    try {
      const response = await fetch("/api/admin/students/update-gpa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: studentId, gpa: gpaValue }),
      });
      const data = await response.json();
      if (data.success) {
        setEditingStudent(null);
        loadData();
      }
    } catch (e) {
      console.error("API validation threshold rejected GPA change", e);
    } finally {
      setTweakLoading(false);
    }
  };

  const triggerUpdateAttendance = async (studentId: string, percentage: string) => {
    setTweakLoading(true);
    try {
      const response = await fetch("/api/admin/students/update-attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: studentId, percentage }),
      });
      const data = await response.json();
      if (data.success) {
        setEditingStudent(null);
        loadData();
      }
    } catch (e) {
      console.error("Communication fail writing attendance", e);
    } finally {
      setTweakLoading(false);
    }
  };

  // Perform calculations strictly over actual current dataset
  const totalAppsCount = applications.length;
  const pendingAppsCount = applications.filter(a => a.status !== "Approved & Enrolled").length;
  const enrolledStudentsCount = students.length;

  const averageTenthPercentage = totalAppsCount > 0
    ? parseFloat((applications.reduce((acc, current) => acc + Number(current.tenthPercentage || 0), 0) / totalAppsCount).toFixed(1))
    : 0;

  // Filter and search application records
  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.studentName.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.applicationId.toLowerCase().includes(appSearch.toLowerCase()) ||
      (app.email && app.email.toLowerCase().includes(appSearch.toLowerCase()));
    
    if (appFilter === "PENDING") {
      return matchesSearch && app.status !== "Approved & Enrolled";
    }
    if (appFilter === "APPROVED") {
      return matchesSearch && app.status === "Approved & Enrolled";
    }
    return matchesSearch;
  });

  // Filter and search enrolled students
  const filteredStudents = students.filter(s => {
    const matchesSearch = 
      s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.id.toLowerCase().includes(studentSearch.toLowerCase());
    
    const matchesStream = studentStreamFilter === "ALL" || s.stream === studentStreamFilter;
    
    return matchesSearch && matchesStream;
  });

  return (
    <div className="bg-[#fcfdfd] min-h-screen py-10 sm:py-14 font-sans text-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Modern Elegant Header (Minimalist Swiss styling) */}
        <div className="md:flex md:items-center md:justify-between border-b border-slate-150 pb-6 mb-8">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-900 text-white rounded tracking-wider uppercase font-mono shadow-xs">
                Staff Desk
              </span>
              <span className="text-[11px] font-medium tracking-wide text-gray-400">
                Authorized Executive Personnel only
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl font-serif">
              Registrar Command Dashboard
            </h2>
            <p className="mt-2 text-xs text-gray-500 max-w-xl leading-relaxed">
              Verify incoming registrations, examine student statement dossiers, update classroom active metrics, and post instantaneous campus bulletins.
            </p>
          </div>
          
          {isAuthenticated && (
            <div className="mt-4 flex md:mt-0 md:ml-4 gap-2 shrink-0">
              <button 
                onClick={loadData}
                disabled={syncLoading}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 font-semibold text-xs text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded shadow-xs focus:ring-1 focus:ring-slate-350 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`h-3 w-3 ${syncLoading ? 'animate-spin text-blue-900' : 'text-slate-500'}`} />
                <span>{syncLoading ? "Syncing..." : "Sync Database"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Credentials check panel if NOT authenticated */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto bg-white rounded border border-slate-200 p-8 shadow-sm" id="admin-auth-pane">
            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 rounded bg-rose-50 text-rose-800 flex items-center justify-center mb-4">
                <Lock className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-xl font-bold font-serif text-slate-950">Administrative Verification</h3>
              <p className="text-xs text-gray-500 mt-1.5">
                Credential authentication required to load registered forms and classroom metrics.
              </p>
            </div>

            {loginError && (
              <div className="mb-4 p-3 rounded bg-red-50 border border-red-100 text-red-700 font-semibold text-xs leading-normal flex items-start gap-1.5">
                <ShieldAlert className="h-4 w-4 shrink-0 text-red-650" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Administrative Email *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="akagamishanks43211234@gmal.com"
                    className="min-h-[44px] w-full rounded border border-slate-250 bg-white pl-10 pr-3.5 text-xs focus:border-blue-900 focus:outline-none placeholder:text-gray-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">System Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="min-h-[44px] w-full rounded border border-slate-250 bg-white pl-10 pr-3.5 text-xs focus:border-blue-900 focus:outline-none placeholder:text-gray-300"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 rounded bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs transition duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin mr-1" />
                    <span>Authorizing Key...</span>
                  </>
                ) : (
                  <span>Verify Credentials</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* MAIN WORKSPACE */
          <div className="space-y-6" id="admin-workspace-pane">
            
            {/* Real Stats Metrics - Clean Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white p-5 rounded border border-slate-200 shadow-xs hover:shadow-sm transition flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-mono">
                    Total Admissions
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900 font-serif block mt-1.5">
                    {totalAppsCount}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Registered Students</span>
                  <span className="font-mono bg-blue-50 text-blue-950 px-1.5 py-0.5 rounded font-bold">Real Count</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-slate-200 shadow-xs hover:shadow-sm transition flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-mono">
                    Pending Decisions
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-amber-600 font-serif block mt-1.5">
                    {pendingAppsCount}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Awaiting Approval</span>
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-slate-200 shadow-xs hover:shadow-sm transition flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-mono">
                    Enrolled Roster
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-slate-800 block mt-1.5 font-serif">
                    {enrolledStudentsCount}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Academics Database</span>
                  <span className="font-mono bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded font-bold">Active</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded border border-slate-200 shadow-xs hover:shadow-sm transition flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-mono">
                    Avg SSC Record
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-blue-900 block mt-1.5 font-serif">
                    {averageTenthPercentage}%
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Applicant Average Score</span>
                  <span className="text-blue-900 font-bold font-mono">10th Class</span>
                </div>
              </div>

            </div>

            {/* Premium Nav Controls */}
            <div className="flex border-b border-slate-200 gap-4" id="admin-sections-nav">
              <button
                onClick={() => { setActiveTab("pipeline"); setSelectedApp(null); }}
                className={`cursor-pointer pb-3 text-xs font-bold uppercase tracking-wider min-h-[44px] transition ${
                  activeTab === "pipeline"
                    ? "border-b-2 border-blue-900 text-blue-900"
                    : "text-slate-400 hover:text-slate-800"
                }`}
              >
                Admissions Pipeline ({filteredApps.length})
              </button>

              <button
                onClick={() => { setActiveTab("students"); setEditingStudent(null); }}
                className={`cursor-pointer pb-3 text-xs font-bold uppercase tracking-wider min-h-[44px] transition ${
                  activeTab === "students"
                    ? "border-b-2 border-blue-900 text-blue-900"
                    : "text-slate-400 hover:text-slate-800"
                }`}
              >
                Enrolled Students ({filteredStudents.length})
              </button>

              <button
                onClick={() => setActiveTab("broadcast")}
                className={`cursor-pointer pb-3 text-xs font-bold uppercase tracking-wider min-h-[44px] transition ${
                  activeTab === "broadcast"
                    ? "border-b-2 border-blue-900 text-blue-900"
                    : "text-slate-400 hover:text-slate-800"
                }`}
              >
                Broadcast Board
              </button>
            </div>

            {/* CONTENT VIEWS */}
            {activeTab === "pipeline" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Main applications list (Spans 8 columns) */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded p-6 shadow-xs space-y-4">
                  
                  {/* Search and filter bar */}
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-between">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search student applications by name, ID or email..."
                        value={appSearch}
                        onChange={(e) => setAppSearch(e.target.value)}
                        className="min-h-[40px] w-full rounded border border-slate-200 pl-9 pr-3 text-xs focus:border-blue-900 focus:outline-none bg-slate-50/50"
                      />
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => setAppFilter("ALL")}
                        className={`cursor-pointer px-3 py-1.5 rounded text-xs font-semibold ${
                          appFilter === "ALL" 
                            ? "bg-slate-900 text-white" 
                            : "bg-slate-50 text-slate-650 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setAppFilter("PENDING")}
                        className={`cursor-pointer px-3 py-1.5 rounded text-xs font-semibold ${
                          appFilter === "PENDING" 
                            ? "bg-amber-600 text-white" 
                            : "bg-slate-50 text-slate-650 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        Pending Decisions
                      </button>
                      <button
                        onClick={() => setAppFilter("APPROVED")}
                        className={`cursor-pointer px-3 py-1.5 rounded text-xs font-semibold ${
                          appFilter === "APPROVED" 
                            ? "bg-emerald-600 text-white" 
                            : "bg-slate-50 text-slate-650 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        Approved & Enrolled
                      </button>
                    </div>
                  </div>

                  {filteredApps.length === 0 ? (
                    <div className="text-center py-10 bg-slate-50 border border-dashed rounded text-slate-400">
                      <FileText className="h-8 w-8 mx-auto text-slate-300 stroke-[1.5] mb-2" />
                      <p className="text-xs font-medium">No real registrations found matching the specifications.</p>
                      <p className="text-[10px] text-gray-400 mt-1">Submit applications from the Admissions portal to see them populate here.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {filteredApps.map((app) => {
                        const isApproved = app.status === "Approved & Enrolled";
                        return (
                          <div 
                            key={app.applicationId}
                            onClick={() => setSelectedApp(app)}
                            className={`py-3.5 px-4 rounded-sm flex items-center justify-between text-xs transition-all cursor-pointer hover:bg-slate-50 border border-transparent ${
                              selectedApp?.applicationId === app.applicationId 
                                ? "bg-blue-50/20 border-slate-200 shadow-xs" 
                                : ""
                            }`}
                          >
                            <div className="min-w-0 pr-4">
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-slate-900 font-serif leading-tight">
                                  {app.studentName}
                                </span>
                                <span className="font-mono text-[10px] text-gray-400 font-semibold uppercase">
                                  ({app.applicationId})
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500 mt-1">
                                <span>Stream: <strong className="text-slate-800 font-semibold">{app.stream} Group</strong></span>
                                <span className="text-gray-300">•</span>
                                <span>10th Mark: <strong className="text-blue-900 font-bold">{app.tenthPercentage}%</strong></span>
                                {app.submitDate && (
                                  <>
                                    <span className="text-gray-300">•</span>
                                    <span>Date: {new Date(app.submitDate).toLocaleDateString()}</span>
                                  </>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                isApproved 
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-150" 
                                  : "bg-amber-50 text-amber-700 border border-amber-150"
                              }`}>
                                {isApproved ? "Approved" : "Awaiting Decision"}
                              </span>
                              <ChevronRight className="h-4 w-4 text-gray-400" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>

                {/* Sidebar Detail Dossier Panel (Spans 4 columns) */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded p-6 shadow-xs">
                  {selectedApp ? (
                    <div className="space-y-6">
                      <div className="pb-3 border-b border-slate-100 flex justify-between items-center">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Applicant Profile Dossier</h4>
                        <button 
                          onClick={() => setSelectedApp(null)}
                          className="p-1 rounded text-gray-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase font-mono">Full Legal Name</p>
                          <h4 className="text-base font-bold text-slate-900 font-serif mt-0.5">{selectedApp.studentName}</h4>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase font-mono">Registered Stream</p>
                            <p className="text-xs text-slate-800 font-semibold mt-0.5">{selectedApp.stream} Group</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase font-mono">10th SSC Core Score</p>
                            <p className="text-xs text-blue-900 font-bold mt-0.5">{selectedApp.tenthPercentage}% Academic</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-50 space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-slate-650">
                            <Mail className="h-3.5 w-3.5 text-gray-400" />
                            <span>{selectedApp.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-650">
                            <Phone className="h-3.5 w-3.5 text-gray-400" />
                            <span>{selectedApp.phone}</span>
                          </div>
                          {selectedApp.parentName && (
                            <div className="flex items-center gap-2 text-slate-650">
                              <User className="h-3.5 w-3.5 text-gray-400" />
                              <span>Parent: <strong>{selectedApp.parentName}</strong></span>
                            </div>
                          )}
                        </div>

                        {selectedApp.notes && (
                          <div className="pt-3 border-t border-slate-50 bg-slate-50/50 p-3 rounded">
                            <p className="text-[10px] font-bold text-gray-400 uppercase font-mono mb-1">Student Personal Statement</p>
                            <p className="text-[11px] text-slate-600 leading-normal italic">
                              "{selectedApp.notes}"
                            </p>
                          </div>
                        )}

                        <div className="pt-4 border-t border-slate-100">
                          {selectedApp.status === "Approved & Enrolled" ? (
                            <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg border border-emerald-100 text-xs flex items-start gap-2">
                              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600 mt-0.5" />
                              <div>
                                <h5 className="font-bold">Authorized Approved Seat</h5>
                                <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                                  This candidate's enrollment profile has been generated, credentials issued, and parent-dashboard records synthesized.
                                </p>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => triggerApprove(selectedApp.applicationId)}
                              className="cursor-pointer w-full bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs py-2.5 px-4 rounded transition flex items-center justify-center gap-1.5 shadow-sm uppercase tracking-wider"
                            >
                              <UserCheck className="h-4 w-4" />
                              <span>Authorize Admittance</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-400">
                      <Info className="h-8 w-8 mx-auto text-slate-350 mb-2 stroke-[1.5]" />
                      <p className="text-xs font-medium">No candidate profile selected.</p>
                      <p className="text-[11px] text-gray-400 mt-1 max-w-xs mx-auto">
                        Click on any applicant row on the left grid panel to examine comprehensive statement remarks and authorize seat admittance.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {activeTab === "students" && (
              <div className="bg-white border border-slate-200 rounded p-6 shadow-xs space-y-6">
                
                {/* Search & Filter Controls */}
                <div className="flex flex-col md:flex-row gap-3 justify-between items-center pb-3 border-b border-slate-100">
                  <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search active student directory by ID or name..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="min-h-[40px] w-full rounded border border-slate-200 pl-10 pr-3.5 text-xs focus:border-blue-900 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                    <select
                      value={studentStreamFilter}
                      onChange={(e) => setStudentStreamFilter(e.target.value)}
                      className="min-h-[38px] rounded border border-slate-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none cursor-pointer"
                    >
                      <option value="ALL">All Streams Group</option>
                      <option value="MPC">MPC (Math, Physics, Chemistry)</option>
                      <option value="BPC">BPC (Biology, Physics, Chemistry)</option>
                      <option value="MEC">MEC (Math, Economics, Commerce)</option>
                      <option value="CEC">CEC (Civics, Economics, Commerce)</option>
                    </select>
                  </div>
                </div>

                {filteredStudents.length === 0 ? (
                  <p className="text-xs text-gray-400 italic text-center py-6">No enrolled files match search criteria. Approve applications to add students.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredStudents.map((std) => (
                      <div key={std.id} className="border border-slate-200 rounded-sm p-4 hover:border-slate-300 transition duration-150 space-y-3 block bg-slate-50/20">
                        {/* ID & Stream Header */}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded tracking-wide">
                            {std.id}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-800">
                            {std.stream} Stream • {std.year || "1st Year"}
                          </span>
                        </div>

                        {/* Name Block */}
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 font-serif leading-tight">{std.name}</h4>
                        </div>

                        {/* Active Metrics Stats */}
                        <div className="grid grid-cols-2 gap-2 bg-white border border-slate-100 p-2.5 rounded-sm">
                          <div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Current GPA</p>
                            <p className="text-sm font-bold text-slate-800 mt-0.5 font-sans">
                              {std.performance?.gpa || "N/A"} <span className="text-[10px] text-gray-400 font-normal">/ 10</span>
                            </p>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Class Attendance</p>
                            <p className="text-sm font-bold text-emerald-800 mt-0.5 font-sans">
                              {std.attendance?.percentage || 0}%
                            </p>
                          </div>
                        </div>

                        {/* Editable controller segment */}
                        {editingStudent === std.id ? (
                          <div className="pt-3 border-t border-slate-100 space-y-3 animate-fade-in" id={`edit-pannel-${std.id}`}>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1">GPA Scale</label>
                                <input
                                  type="text"
                                  placeholder="GPA, e.g. 9.4"
                                  value={tempGpa}
                                  onChange={(e) => setTempGpa(e.target.value)}
                                  className="w-full text-center border rounded p-1 border-slate-200 font-mono text-xs focus:border-blue-900 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1">Attendance %</label>
                                <input
                                  type="text"
                                  placeholder="Attendance, e.g. 92.5"
                                  value={tempAttendance}
                                  onChange={(e) => setTempAttendance(e.target.value)}
                                  className="w-full text-center border rounded p-1 border-slate-200 font-mono text-xs focus:border-blue-900 focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="flex gap-2 text-xs">
                              <button
                                onClick={() => {
                                  triggerUpdateGpa(std.id, tempGpa);
                                  triggerUpdateAttendance(std.id, tempAttendance);
                                }}
                                disabled={tweakLoading}
                                className="cursor-pointer flex-1 bg-blue-950 font-bold hover:bg-black text-white text-[10px] uppercase py-1.5 rounded text-center"
                              >
                                {tweakLoading ? "Saving" : "Save Changes"}
                              </button>
                              <button
                                onClick={() => setEditingStudent(null)}
                                className="cursor-pointer border border-slate-200 text-slate-600 hover:bg-slate-50 text-[10px] uppercase py-1.5 rounded px-2"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="pt-2 border-t border-slate-100 flex justify-end">
                            <button
                              onClick={() => {
                                setEditingStudent(std.id);
                                setTempGpa(std.performance?.gpa?.toString() || "");
                                setTempAttendance(std.attendance?.percentage?.toString() || "");
                              }}
                              className="cursor-pointer text-[10px] hover:bg-blue-50 text-blue-900 border border-blue-50 hover:border-blue-100 font-bold px-3 py-1.5 rounded transition"
                            >
                              Tweak Scholastic Metrics
                            </button>
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {activeTab === "broadcast" && (
              <div className="bg-white border border-slate-200 rounded p-6 shadow-xs max-w-2xl mx-auto space-y-6">
                
                <div>
                  <h4 className="text-base font-bold text-slate-900 font-serif flex items-center gap-2">
                    <Megaphone className="h-5 w-5 text-blue-900" />
                    <span>Global Parent Board Alerts</span>
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Compose announcements to scatter across parent dashboard accounts immediately. 
                  </p>
                </div>

                {broadcastSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 font-semibold text-xs rounded flex items-center gap-1.5">
                    <Check className="h-4.5 w-4.5 text-emerald-600" />
                    <span>Announcement broadcasted successfully! Added to state tracking list.</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Announcement text *</label>
                    <textarea
                      rows={4}
                      value={broadcastMsg}
                      onChange={(e) => setBroadcastMsg(e.target.value)}
                      placeholder="Type the message detail clearly (e.g., 'Kakatiya Junior College: Mid-term results have been uploaded. Parents may inspect the subject report card grades.')"
                      className="w-full rounded border border-slate-250 bg-white p-3 text-xs focus:border-blue-900 focus:outline-none"
                    />
                  </div>

                  <button
                    onClick={() => {
                      if (!broadcastMsg.trim()) return;
                      triggerBroadcast(broadcastMsg);
                    }}
                    disabled={broadcastLoading || !broadcastMsg.trim()}
                    className="cursor-pointer bg-blue-900 hover:bg-blue-950 font-bold text-xs text-white max-w-[200px] w-full min-h-[44px] rounded transition shadow-sm uppercase tracking-wider disabled:opacity-50 flex items-center justify-center gap-1"
                  >
                    {broadcastLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin mr-1" />
                        <span>Broadcasting...</span>
                      </>
                    ) : (
                      <span>Publish Alert</span>
                    )}
                  </button>
                </div>

                <div className="bg-slate-50/50 p-4 border border-teal-50 rounded text-[11px] text-slate-650 leading-relaxed space-y-2">
                  <div className="flex items-center gap-1.5 text-blue-900 font-bold">
                    <Info className="h-4 w-4" />
                    <span>Pre-configured Board Bulletins Templates</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-500">
                    <li>"Board exam scheduled dates for Senior Intermediate pupils are announced."</li>
                    <li>"Special pre-IIT/NEET parent counselling scheduled for tomorrow Saturday."</li>
                    <li>"Quarterly fees deposit invoice reminders have been sent to registered phones."</li>
                  </ul>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
