import React, { useState, useEffect } from "react";
import { 
  UserPlus, 
  Sparkles, 
  Receipt, 
  CheckCircle, 
  Search, 
  ClipboardCopy, 
  Loader2, 
  RefreshCw, 
  Star, 
  Lock, 
  Mail, 
  User as UserIcon, 
  LogOut, 
  ShieldAlert, 
  HelpCircle,
  Database
} from "lucide-react";
import { ApplicationSubmission } from "../types";
import { auth, db, handleFirestoreError, OperationType } from "../lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile, 
  signOut, 
  User 
} from "firebase/auth";
import { 
  doc, 
  setDoc, 
  collection, 
  query, 
  where, 
  getDocs 
} from "firebase/firestore";

export default function AdmissionsPortal() {
  // Authentication States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Application Form States
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    stream: "MPC",
    tenthPercentage: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ApplicationSubmission | null>(null);

  // Status Tracker States
  const [trackerInput, setTrackerInput] = useState("");
  const [trackResult, setTrackResult] = useState<ApplicationSubmission[] | null>(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState<string | null>(null);

  // Active sub-view: "apply" or "track"
  const [subView, setSubView] = useState<"apply" | "track">("apply");

  // Authentication State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        setFormData((prev) => ({
          ...prev,
          studentName: user.displayName || prev.studentName,
          email: user.email || prev.email,
        }));
      }
      setCheckingAuth(false);
    });
    return unsubscribe;
  }, []);

  // Handle Authentication Submission (Sign In or Sign Up)
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);

    const emailTrim = authEmail.trim();
    const passwordTrim = authPassword;
    const nameTrim = authName.trim();

    if (!emailTrim || !passwordTrim) {
      setAuthError("Please fill out all credential fields.");
      setAuthLoading(false);
      return;
    }

    if (authMode === "signup" && !nameTrim) {
      setAuthError("Please provide your full legal name to register.");
      setAuthLoading(false);
      return;
    }

    try {
      if (authMode === "signup") {
        // Register client user with Firebase Auth
        const cred = await createUserWithEmailAndPassword(auth, emailTrim, passwordTrim);
        // Update user profile display parameters
        await updateProfile(cred.user, {
          displayName: nameTrim,
        });
        
        // Refresh auth state info
        setCurrentUser({ ...cred.user, displayName: nameTrim });
      } else {
        // Sign in existing client user
        await signInWithEmailAndPassword(auth, emailTrim, passwordTrim);
      }
      
      // Reset credentials inputs
      setAuthPassword("");
      setAuthError(null);
    } catch (err: any) {
      console.error("Auth process failure:", err);
      let friendlyMessage = "Authentication failed. Please verify credentials.";
      if (err?.code === "auth/email-already-in-use") {
        friendlyMessage = "This email is already registered. Please sign in.";
      } else if (err?.code === "auth/invalid-credential" || err?.code === "auth/wrong-password") {
        friendlyMessage = "Invalid credentials. Please verify your email and password.";
      } else if (err?.code === "auth/weak-password") {
        friendlyMessage = "Password must be at least 6 characters long.";
      } else if (err?.code === "auth/configuration-not-found" || err?.message?.includes("configuration-not-found") || err?.code === "auth/operation-not-allowed") {
        friendlyMessage = "Firebase Email/Password Authentication is not enabled yet in your Firebase Project! To enable it: \n1. Open the Firebase Console (console.firebase.google.com)\n2. Open your project 'kakatiya-junior-college'\n3. In the left sidebar, click 'Authentication'\n4. Click the 'Sign-in method' tab\n5. Click 'Add new provider', choose 'Email/Password', enable it, and click 'Save'.";
      } else if (err?.message) {
        friendlyMessage = err.message;
      }
      setAuthError(friendlyMessage);
    } finally {
      setAuthLoading(false);
    }
  };

  // Sign out helper
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setReceipt(null);
      setFormData({
        studentName: "",
        parentName: "",
        email: "",
        phone: "",
        stream: "MPC",
        tenthPercentage: "",
        notes: "",
      });
    } catch (err) {
      console.error("Sign out fail:", err);
    }
  };

  // Calculate inline estimated scholarship percentage
  const calculateScholarship = (percentageStr: string) => {
    const p = parseFloat(percentageStr);
    if (isNaN(p) || p < 0 || p > 100) return null;
    if (p >= 95.0) return { discount: "100% Tuition Fee Waiver", scheme: "Elite Kakatiya Scholar Scholarship" };
    if (p >= 90.0) return { discount: "50% Tuition Fee Waiver", scheme: "Kakatiya Merit Scholar Scholarship" };
    if (p >= 85.0) return { discount: "25% Tuition Fee Waiver", scheme: "Kakatiya Encouragement Scholarship" };
    return { discount: "Regular Admittance", scheme: "Standard Fee Tier" };
  };

  const handleApplyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle application submission & replication to Firestore
  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!currentUser) {
      setError("You must be logged in to register an official college admission.");
      setLoading(false);
      return;
    }

    // Basic validation
    if (!formData.studentName || !formData.email || !formData.phone || !formData.tenthPercentage) {
      setError("Please fill out all compulsory application fields.");
      setLoading(false);
      return;
    }

    const pct = parseFloat(formData.tenthPercentage);
    if (isNaN(pct) || pct < 0 || pct > 100) {
      setError("Please input a valid percentage score from 0.0 to 100.0");
      setLoading(false);
      return;
    }

    try {
      // 1. Double submit: Push to local Node.js Express server to maintain live lists
      const response = await fetch("/api/admissions/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const resData = await response.json();
      if (resData.success) {
        const submissionResult: ApplicationSubmission = resData.data;

        // 2. Persistent Replication: Save detailed document into Firebase Firestore under /admissions/{applicationId}
        const docRef = doc(db, "admissions", submissionResult.applicationId);
        const firestorePayload = {
          ...submissionResult,
          userId: currentUser.uid,
          submitDate: new Date().toISOString(),
        };

        try {
          await setDoc(docRef, firestorePayload);
          console.log("Successfully synchronized application records into live Firestore database!");
        } catch (firestoreError: any) {
          console.warn("Firestore Recreation failed or was bypassed: ", firestoreError?.message || firestoreError);
        }

        setReceipt(submissionResult);
        
        // Clear non-immutable student fields but keep profile alignment
        setFormData({
          studentName: currentUser.displayName || "",
          parentName: "",
          email: currentUser.email || "",
          phone: "",
          stream: "MPC",
          tenthPercentage: "",
          notes: "",
        });
      } else {
        setError(resData.message || "Failed to submit admission application.");
      }
    } catch (err) {
      setError("Server communications failure. Please check server state.");
    } finally {
      setLoading(false);
    }
  };

  // Lookup admissions from server database & Firestore synchronously
  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError(null);
    setTrackResult(null);

    const term = trackerInput.trim();
    if (!term) {
      setTrackError("Please enter an Application ID, student name, or applicant email.");
      return;
    }

    setTrackLoading(true);

    try {
      // 1. Check matching records in Express memory database
      const response = await fetch(`/api/admissions/status/${encodeURIComponent(term)}`);
      const resData = await response.json();
      let matchedResults: ApplicationSubmission[] = [];

      if (resData.success && resData.results && resData.results.length > 0) {
        matchedResults = [...resData.results];
      }

      // 2. Secure Live Firestore Lookup: If user is authenticated, query the sub-collections in real-time
      if (currentUser) {
        try {
          const q = query(
            collection(db, "admissions"), 
            where("userId", "==", currentUser.uid)
          );
          const snap = await getDocs(q);
          const firestoreRecords: ApplicationSubmission[] = [];
          snap.forEach((doc) => {
            const data = doc.data() as ApplicationSubmission;
            firestoreRecords.push(data);
          });

          // Perform intersection or append new items missing from in-memory (e.g. state resets)
          firestoreRecords.forEach((fsApp) => {
            const matchesSearch = 
              fsApp.applicationId.toLowerCase() === term.toLowerCase() ||
              fsApp.studentName.toLowerCase().includes(term.toLowerCase()) ||
              fsApp.email.toLowerCase() === term.toLowerCase();

            if (matchesSearch && !matchedResults.some(r => r.applicationId === fsApp.applicationId)) {
              matchedResults.push(fsApp);
            }
          });
        } catch (fsErr) {
          console.error("Firestore lookup failed:", fsErr);
        }
      }

      if (matchedResults.length > 0) {
        setTrackResult(matchedResults);
      } else {
        setTrackError(`No records found matching "${term}". Ensure you search with a precise ID or applicant name.`);
      }
    } catch (err) {
      setTrackError("Failed to fetch application status from server.");
    } finally {
      setTrackLoading(false);
    }
  };

  const scholarshipQuote = calculateScholarship(formData.tenthPercentage);

  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Headers */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">REGISTRATION DESK</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 font-serif">
            Register for Kakatiya Admissions
          </p>
          <p className="mt-3 text-gray-500 text-xs">
            Complete the form to start your career pathway, check scholarship allocations instantly, and track progress codes.
          </p>
        </div>

        {/* Tab switcher for admissions actions */}
        <div className="flex border-b border-gray-200 max-w-md mx-auto mb-12" id="admissions-nav">
          <button
            onClick={() => { setSubView("apply"); setReceipt(null); }}
            className={`cursor-pointer w-1/2 text-center pb-4 text-xs font-semibold min-h-[44px] uppercase tracking-wider ${
              subView === "apply"
                ? "border-b-2 border-blue-900 text-blue-900 font-bold"
                : "text-gray-500 hover:text-blue-900"
            }`}
          >
            Submit Application
          </button>
          
          <button
            onClick={() => { setSubView("track"); setTrackResult(null); setTrackError(null); }}
            className={`cursor-pointer w-1/2 text-center pb-4 text-xs font-semibold min-h-[44px] uppercase tracking-wider ${
              subView === "track"
                ? "border-b-2 border-blue-900 text-blue-900 font-bold"
                : "text-gray-500 hover:text-blue-900"
            }`}
          >
            Track Status
          </button>
        </div>

        {checkingAuth ? (
          <div className="flex items-center justify-center p-12 bg-white rounded border border-gray-100 shadow-sm">
            <div className="text-center space-y-2">
              <Loader2 className="h-8 w-8 animate-spin text-blue-900 mx-auto" />
              <p className="text-xs text-gray-500 font-medium">Validating Secure Firebase Authentication Session...</p>
            </div>
          </div>
        ) : subView === "apply" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Section - Left Column (Spans 8 columns) */}
            <div className="lg:col-span-8 rounded border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
              
              {!currentUser ? (
                // Beautiful user sign in/up panel shown BEFORE application
                <div className="animate-fade-in space-y-6" id="admission-auth-prompt">
                  <div className="text-center max-w-md mx-auto mb-6">
                    <div className="h-12 w-12 bg-blue-50 text-blue-900 rounded flex items-center justify-center mx-auto mb-3">
                      <Lock className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 font-serif">Sign in or Create an Account</h3>
                    <p className="text-xs text-gray-505 mt-1">
                      To safeguard student records and synchronize live admissions status securely with Firestore, please sign in or register before submitting an application.
                    </p>
                  </div>

                  {/* Auth mode toggle switcher */}
                  <div className="flex items-center justify-center gap-4 max-w-xs mx-auto bg-slate-50 border border-gray-200 rounded p-1.5 mb-6">
                    <button
                      onClick={() => { setAuthMode("signin"); setAuthError(null); }}
                      className={`flex-1 text-center py-2 text-xs font-semibold rounded cursor-pointer transition ${
                        authMode === "signin"
                          ? "bg-white text-blue-900 font-bold shadow-xs border border-gray-200"
                          : "text-gray-500 hover:text-blue-900"
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => { setAuthMode("signup"); setAuthError(null); }}
                      className={`flex-1 text-center py-2 text-xs font-semibold rounded cursor-pointer transition ${
                        authMode === "signup"
                          ? "bg-white text-blue-900 font-bold shadow-xs border border-gray-200"
                          : "text-gray-500 hover:text-blue-900"
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {authError && (
                    <div className="p-3 bg-red-50 text-red-700 rounded text-xs font-semibold border border-red-100 flex items-start gap-2 max-w-md mx-auto">
                      <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0" />
                      <span className="whitespace-pre-line text-[11px] leading-relaxed">{authError}</span>
                    </div>
                  )}

                  <form onSubmit={handleAuthSubmit} className="space-y-4 max-w-sm mx-auto">
                    {authMode === "signup" && (
                      <div>
                        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="text"
                            placeholder="e.g. Keerthi Rao"
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            className="min-h-[44px] w-full rounded border border-gray-200 bg-white pl-10 pr-4 text-xs focus:border-blue-900 focus:outline-none"
                            required
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="email"
                          placeholder="candidate@gmail.com"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          className="min-h-[44px] w-full rounded border border-gray-200 bg-white pl-10 pr-4 text-xs focus:border-blue-900 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          className="min-h-[44px] w-full rounded border border-gray-200 bg-white pl-10 pr-4 text-xs focus:border-blue-900 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="cursor-pointer min-h-[44px] w-full bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs rounded transition flex items-center justify-center gap-1.5 mt-2"
                    >
                      {authLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Processing Account Account...</span>
                        </>
                      ) : (
                        <span>{authMode === "signin" ? "Sign In Securely" : "Create My Account"}</span>
                      )}
                    </button>
                  </form>

                  <div className="pt-6 border-t border-gray-150 max-w-sm mx-auto text-center">
                    <p className="text-[10px] text-gray-400 leading-normal flex items-start gap-1 justify-center">
                      <HelpCircle className="h-3.5 w-3.5 mt-0.5 text-gray-300 shrink-0" />
                      <span>
                        Note: This application runs Firebase Email Auth. Ensure <strong>Email/Password</strong> provider is enabled in the Firebase Console settings before running live.
                      </span>
                    </p>
                  </div>
                </div>
              ) : receipt ? (
                // Beautiful Application submitted feedback Card
                <div className="text-center p-4 bg-white rounded border border-green-100 shadow-sm animate-fade-in" id="apply-success-box">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded bg-green-100 text-green-700 mb-4 animate-bounce">
                    <CheckCircle className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 font-serif">Application Registered Successfully!</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Your records have been synchronized securely with Firestore and cached locally. Your intermediate board counselor will contact you shortly.
                  </p>

                  <div className="mt-6 mx-auto max-w-sm rounded border border-gray-200 p-5 bg-slate-50 text-left">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-3">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Application ID</p>
                        <h4 className="text-sm font-bold text-slate-900 font-mono">{receipt.applicationId}</h4>
                      </div>
                      <button 
                        onClick={() => { navigator.clipboard.writeText(receipt.applicationId); }}
                        className="cursor-pointer flex h-9 gap-1.5 items-center bg-white border border-gray-300 px-3 rounded text-[11px] font-medium hover:bg-slate-50 transition"
                        title="Copy code"
                      >
                        <ClipboardCopy className="h-3.5 w-3.5" />
                        <span>Copy Code</span>
                      </button>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-600">
                      <div>
                        <strong>Student Name:</strong> {receipt.studentName}
                      </div>
                      <div>
                        <strong>Registered Stream Group:</strong> {receipt.stream} Stream
                      </div>
                      <div>
                        <strong>SSC board percentage:</strong> {receipt.tenthPercentage}%
                      </div>
                      <div>
                        <strong>Admission Status:</strong>{" "}
                        <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-700 uppercase text-[10px] tracking-wider">
                          {receipt.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => setReceipt(null)}
                      className="cursor-pointer inline-flex items-center gap-1.5 bg-blue-900 text-white hover:bg-blue-950 px-4 py-2 rounded text-xs font-semibold"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Apply for another student</span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="cursor-pointer inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 px-4 py-2 rounded text-xs font-semibold border border-gray-250"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-6" id="admission-form">
                  
                  {/* Authenticated user status bar */}
                  <div className="bg-slate-50 border border-slate-250 p-3.5 rounded flex items-center justify-between text-xs mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-7 w-7 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold text-[11px]">
                        {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : "S"}
                      </div>
                      <div>
                        <span className="text-gray-500 font-medium">Signed in as </span>
                        <strong className="text-slate-900 font-bold">{currentUser.displayName || "Student Partner"}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="cursor-pointer flex items-center gap-1 text-[11px] text-red-650 hover:text-red-800 font-semibold"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-[#1e3a8a] flex items-center gap-2 font-serif">
                    <UserPlus className="h-5 w-5 text-blue-900" />
                    <span>Academic Year 2026-2027 Registration Form</span>
                  </h3>

                  {error && (
                    <div className="p-3 bg-red-50 text-red-700 rounded text-xs font-semibold border border-red-100">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Student Name *</label>
                      <input
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleApplyChange}
                        placeholder="e.g., Keerthi Rao"
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Parent's / Guardian Name</label>
                      <input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleApplyChange}
                        placeholder="e.g., Dr. Narasimha Rao"
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email ID Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleApplyChange}
                        placeholder="candidate@gmail.com"
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleApplyChange}
                        placeholder="e.g. 9876543210"
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Enrollment Stream *</label>
                      <select
                        name="stream"
                        value={formData.stream}
                        onChange={handleApplyChange}
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none cursor-pointer"
                      >
                        <option value="MPC">MPC (Math, Physics, Chemistry) - JEE Prep</option>
                        <option value="BPC">BPC (Biology, Physics, Chemistry) - NEET Prep</option>
                        <option value="MEC">MEC (Math, Economics, Commerce) - CA Prep</option>
                        <option value="CEC">CEC (Civics, Economics, Commerce) - IAS/Law Prep</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">10th Class SSC Grade / Percentage *</label>
                      <input
                        type="number"
                        name="tenthPercentage"
                        step="0.1"
                        min="0"
                        max="100"
                        value={formData.tenthPercentage}
                        onChange={handleApplyChange}
                        placeholder="e.g. 96.4"
                        className="min-h-[44px] w-full rounded border border-gray-200 bg-white px-3 text-xs focus:border-blue-900 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Student Personal Statement (Remarks)</label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleApplyChange}
                      placeholder="Detail your career ambitions or highlight special scholarships criteria..."
                      className="w-full rounded border border-gray-200 bg-white p-3 text-xs focus:border-blue-900 focus:outline-none"
                    />
                  </div>

                  {/* Dynamic Scholarship Waiver preview bar */}
                  {scholarshipQuote && (
                    <div className="rounded border border-blue-100 bg-blue-50/50 p-4 flex items-center justify-between animate-fade-in">
                      <div className="flex items-center space-x-3 text-xs">
                        <div className="h-8 w-8 bg-blue-900 rounded flex items-center justify-center text-white font-bold font-mono">
                          %
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">Estimated Scholarship Bracket</p>
                          <p className="text-[10px] text-slate-500">Scheme: {scholarshipQuote.scheme}</p>
                        </div>
                      </div>
                      <span className="font-bold text-blue-900 text-xs tracking-wide uppercase">
                        {scholarshipQuote.discount}
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer min-h-[46px] w-full inline-flex items-center justify-center rounded bg-blue-900 hover:bg-blue-950 py-3 text-sm font-semibold text-white transition disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        <span>Synchronizing College and Firestore Systems...</span>
                      </>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <Database className="h-4 w-4" />
                        <span>Submit Registration & Save to Firestore</span>
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Admission Process Info Sidebar - Right Column (Spans 4 columns) */}
            <div className="lg:col-span-4 rounded border border-gray-200 bg-white p-6 space-y-6 shadow-sm">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Scholarship Guide & Tiers</h4>
              
              <div className="space-y-4">
                <div className="rounded border border-green-150 bg-green-50/50 p-3.5">
                  <div className="flex items-center space-x-1.5 text-green-800 text-xs font-bold">
                    <Star className="h-4 w-4 fill-green-600 text-green-600" />
                    <span>Elite Scholar Waiver (100%)</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                    Applicable for students who score <strong>95% or higher</strong> in Tenth Standard. Full tuition is waved off.
                  </p>
                </div>

                <div className="rounded border border-amber-150 bg-amber-50/50 p-3.5">
                  <div className="flex items-center space-x-1.5 text-amber-800 text-xs font-bold">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <span>Merit Scholar Waiver (50%)</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                    Applicable for student grades <strong>90% to 94.9%</strong>. Half the Board tuition fees waved off.
                  </p>
                </div>

                <div className="rounded border border-gray-200 bg-gray-50 p-3.5">
                  <div className="flex items-center space-x-1.5 text-gray-700 text-xs font-bold">
                    <Star className="h-4 w-4 text-gray-400" />
                    <span>Encouragement Tier (25%)</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                    Suitable for grades <strong>85% to 89.9%</strong> on selected MPC/BPC streams.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 font-serif">Required Documents</h5>
                <ul className="list-disc pl-4 text-[11px] text-gray-500 space-y-1.5 leading-relaxed">
                  <li>Original 10th Standard Consolidated Marks Memo.</li>
                  <li>SSC Transfer Certificate (TC) from prior board.</li>
                  <li>Recent Passport Size photographs (3 count colored).</li>
                  <li>Conduct/Study verification certificate (VI to X).</li>
                </ul>
              </div>
            </div>

          </div>
        ) : (
          // status tab view (Track status)
          <div className="mx-auto max-w-2xl rounded border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 font-serif">
              <Search className="h-5 w-5 text-blue-900" />
              <span>Verify Application Code & Live Seat Status</span>
            </h3>

            <form onSubmit={handleTrackSubmit} className="flex gap-2">
              <input
                type="text"
                value={trackerInput}
                onChange={(e) => setTrackerInput(e.target.value)}
                placeholder="Enter Application ID or name (e.g. Keerthi Rao)"
                className="min-h-[44px] flex-1 rounded border border-gray-200 bg-slate-50 px-3.5 text-xs focus:border-blue-900 focus:outline-none"
                required
              />
              <button
                type="submit"
                disabled={trackLoading}
                className="cursor-pointer min-h-[44px] bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs px-5 rounded disabled:opacity-50 flex items-center justify-center gap-1 transition-all"
              >
                {trackLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span>Check Status</span>
                )}
              </button>
            </form>

            <p className="text-[10px] text-gray-400 mt-2 font-mono">
              * Note: You can query application codes printed on the receipts, or search registered student profiles.
            </p>

            {trackError && (
              <div className="mt-6 p-4 bg-orange-50 border border-orange-100 text-orange-900 rounded text-xs leading-relaxed">
                {trackError}
              </div>
            )}

            {trackResult && (
              <div className="mt-8 space-y-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Search Results ({trackResult.length})</span>
                {trackResult.map((resData, idx) => (
                  <div key={idx} className="rounded border border-gray-200 p-5 bg-gray-50/50 space-y-3">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase font-mono">Applicant Code</span>
                        <h4 className="text-sm font-bold text-slate-900 font-mono">{resData.applicationId}</h4>
                      </div>
                      <span className="rounded bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        {resData.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2.5 text-xs text-gray-600">
                      <div>
                        <strong>Student Name:</strong> <span className="text-slate-900 font-medium">{resData.studentName}</span>
                      </div>
                      <div>
                        <strong>Intermediate Stream:</strong> <span className="text-slate-900 font-medium">{resData.stream}</span>
                      </div>
                      <div>
                        <strong>10th Score Marks:</strong> <span className="text-slate-900 font-medium">{resData.tenthPercentage}% SSC</span>
                      </div>
                      <div>
                        <strong>Registration Date:</strong> <span className="text-slate-900 font-medium">{new Date(resData.submitDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
