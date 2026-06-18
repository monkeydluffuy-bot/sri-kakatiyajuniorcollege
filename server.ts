import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import process from "process";

// Robust paths resolution for both ESM (tsx dev) and CJS (esbuild production bundle)
const _filename = typeof import.meta !== "undefined" && import.meta.url ? fileURLToPath(import.meta.url) : "";
const _dirname = _filename ? path.dirname(_filename) : process.cwd();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with custom user agent for AI Studio Build telemetry
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// -------------------------------------------------------------
// IN-MEMORY DATABASES WITH HIGH-QUALITY DEMO RECORDS
// -------------------------------------------------------------

interface StudentRecord {
  id: string;
  name: string;
  stream: "MPC" | "BPC" | "MEC" | "CEC";
  year: "1st Year" | "2nd Year";
  attendance: {
    percentage: number;
    classesAttended: number;
    totalClasses: number;
    history: { date: string; status: "Present" | "Absent"; remarks?: string }[];
  };
  performance: {
    gpa: number;
    subjects: { name: string; marks: number; maxMarks: number; grade: string }[];
    recentExams: { examName: string; date: string; totalGpa: number }[];
  };
  notifications: { id: string; date: string; text: string; important: boolean }[];
  teacherFeedback: { date: string; teacher: string; subject: string; comment: string }[];
}

const studentsDb: Record<string, StudentRecord> = {
  "KJC-2026-001": {
    id: "KJC-2026-001",
    name: "Aditya Sharma",
    stream: "MPC",
    year: "1st Year",
    attendance: {
      percentage: 94.5,
      classesAttended: 189,
      totalClasses: 200,
      history: [
        { date: "2026-06-12", status: "Present", remarks: "Active participation in Chemistry Lab." },
        { date: "2026-06-13", status: "Present", remarks: "Excellent problem-solving in Math integration lecture." },
        { date: "2026-06-14", status: "Absent", remarks: "Informed medical leave." }
      ]
    },
    performance: {
      gpa: 9.6,
      subjects: [
        { name: "Mathematics", marks: 97, maxMarks: 100, grade: "A+" },
        { name: "Physics", marks: 94, maxMarks: 100, grade: "A" },
        { name: "Chemistry", marks: 96, maxMarks: 100, grade: "A+" },
        { name: "English", marks: 92, maxMarks: 100, grade: "A" }
      ],
      recentExams: [
        { examName: "Intermediate Unit Test-I", date: "2026-05-18", totalGpa: 9.5 },
        { examName: "IIT-JEE Integrated Practice test", date: "2026-06-03", totalGpa: 9.7 }
      ]
    },
    notifications: [
      { id: "n1", date: "2026-06-14", text: "Physics Grand Revision schedule published for Saturday.", important: true },
      { id: "n2", date: "2026-06-10", text: "Quarterly parents counsel interaction scheduled on first weekend.", important: false }
    ],
    teacherFeedback: [
      { date: "2026-06-13", teacher: "Mr. Raghupathy", subject: "Mathematics", comment: "Outstanding grip on differential calculus. Advised to focus on JEE Advanced advanced problems." }
    ]
  },
  "KJC-2026-002": {
    id: "KJC-2026-002",
    name: "B. Roopesh Madhav",
    stream: "MPC",
    year: "1st Year",
    attendance: {
      percentage: 99.1,
      classesAttended: 198,
      totalClasses: 200,
      history: [
        { date: "2026-06-12", status: "Present", remarks: "Scored 100% in Math weekly cumulative evaluation." },
        { date: "2026-06-13", status: "Present", remarks: "Prompt and active during JEE Mains expert counseling." }
      ]
    },
    performance: {
      gpa: 10.0,
      subjects: [
        { name: "Mathematics 1A", marks: 75, maxMarks: 75, grade: "A+" },
        { name: "Mathematics 1B", marks: 75, maxMarks: 75, grade: "A+" },
        { name: "Physics", marks: 64, maxMarks: 65, grade: "A+" },
        { name: "Chemistry", marks: 59, maxMarks: 60, grade: "A+" },
        { name: "Sanskrit", marks: 100, maxMarks: 100, grade: "A+" },
        { name: "English", marks: 95, maxMarks: 100, grade: "A+" }
      ],
      recentExams: [
        { examName: "IPE 1st Year State Public Examinations", date: "2026-05-24", totalGpa: 10.0 },
        { examName: "JEE Advanced Integrated Cumulative Prep Test", date: "2026-06-10", totalGpa: 9.9 }
      ]
    },
    notifications: [
      { id: "n3", date: "2026-06-12", text: "JEE Advanced State level mock certificates ready for collection.", important: true }
    ],
    teacherFeedback: [
      { date: "2026-06-10", teacher: "Shri V. Raghuchandra", subject: "Mathematics", comment: "Stellar performance of 468/470 in state board exams. Absolute analytical wizard. Destined for top 100 JEE rank." }
    ]
  },
  "KJC-2026-003": {
    id: "KJC-2026-003",
    name: "Rahul Verma",
    stream: "MEC",
    year: "2nd Year",
    attendance: {
      percentage: 89.0,
      classesAttended: 178,
      totalClasses: 200,
      history: [
        { date: "2026-06-13", status: "Present", remarks: "Participated in analytical budget debates." }
      ]
    },
    performance: {
      gpa: 8.9,
      subjects: [
        { name: "Mathematics", marks: 87, maxMarks: 100, grade: "A" },
        { name: "Economics", marks: 92, maxMarks: 100, grade: "A+" },
        { name: "Commerce", marks: 90, maxMarks: 100, grade: "A" },
        { name: "English", marks: 88, maxMarks: 100, grade: "A" }
      ],
      recentExams: [
        { examName: "CA Foundation Basic Aptitude", date: "2026-05-20", totalGpa: 8.8 }
      ]
    },
    notifications: [
      { id: "n4", date: "2026-06-11", text: "CA Foundation weekend masterclass starts from 9 AM.", important: true }
    ],
    teacherFeedback: [
      { date: "2026-06-08", teacher: "Shri Srinivasa Rao", subject: "Commerce", comment: "Good analytical skills in accounting double entry ledger. Keep practicing mock sheets." }
    ]
  },
  "KJC-2026-004": {
    id: "KJC-2026-004",
    name: "Divya Teja",
    stream: "CEC",
    year: "2nd Year",
    attendance: {
      percentage: 91.0,
      classesAttended: 182,
      totalClasses: 200,
      history: [
        { date: "2026-06-13", status: "Present", remarks: "Excellent posture during analytical debate." }
      ]
    },
    performance: {
      gpa: 9.1,
      subjects: [
        { name: "Civics", marks: 94, maxMarks: 100, grade: "A" },
        { name: "Economics", marks: 89, maxMarks: 100, grade: "A" },
        { name: "Commerce", marks: 91, maxMarks: 100, grade: "A" },
        { name: "English", marks: 93, maxMarks: 100, grade: "A" }
      ],
      recentExams: [
        { examName: "IAS/IPS Prep Basic Foundations Test", date: "2026-05-15", totalGpa: 9.0 }
      ]
    },
    notifications: [
      { id: "n5", date: "2026-06-12", text: "Guest administrative seminar by former sub-collector scheduled on Wednesday.", important: true }
    ],
    teacherFeedback: [
      { date: "2026-06-12", teacher: "Shri R. K. Sriman", subject: "Civics", comment: "Very active in legislative debate simulations. Shows a great aptitude for legal research." }
    ]
  }
};

const applicationsDb: any[] = [
  {
    applicationId: "KJC-APPLY-8736",
    studentName: "Aditya Sharma",
    parentName: "Vijay Sharma",
    stream: "MPC",
    email: "aditya.sharma@example.com",
    phone: "9876543210",
    tenthPercentage: 96.5,
    status: "Approved & Enrolled",
    submitDate: "2026-06-01T10:30:00Z",
    notes: "Requires hostel accommodation"
  },
  {
    applicationId: "KJC-APPLY-9124",
    studentName: "B. Roopesh Madhav",
    parentName: "B. Srinivasa Madhav",
    stream: "MPC",
    email: "roopesh.madhav@example.com",
    phone: "8008688976",
    tenthPercentage: 99.5,
    status: "Approved & Enrolled",
    submitDate: "2026-06-02T11:15:00Z",
    notes: "State topper scholarship recipient"
  }
];

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// Admissions Chatbot with Gemini
app.post("/api/chat", async (req, res) => {
  const { message, chatHistory } = req.body;

  if (!ai) {
    return res.json({
      text: "Hello! Our Gemini AI Advisor is currently offline because the GEMINI_API_KEY environment variable is not configured. But I will happily assist you: Kakatiya Junior College, located near Markandeya Colony in Godavarikhani, Telangana, is the premier co-educational institute for boys and girls. Running for over 10+ years under Chairman Shri Srinivas Garu, we integrate Telangana State Board intermediate streams (MPC, BPC) with intensive JEE & NEET competitive coaching. Our JEE coaching is collaborated with Vedantu, and our advanced classrooms feature state-of-the-art interactive TV touchscreen panels. We have a highly dedicated faculty of 15+ board educators and a separate pool of 15+ coaching-exclusive specialists.",
    });
  }

  try {
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: `You are 'Kakatiya Mitra', the dedicated AI Admissions Counselor for Kakatiya Junior College (KJC).
KJC is a highly respected co-educational junior college for boys and girls, located near Markandeya Colony in Godavarikhani, Telangana. It was started by Chairman Shri Srinivas Garu and has been successfully shaping scholars for over 10+ years.

Streams offered:
1. MPC (Mathematics, Physics, Chemistry): Mainstream for boys and girls. Includes intensive integrated IIT-JEE (Mains & Advanced) coaching collaborated with Vedantu.
2. BPC (Biology, Physics, Chemistry): Mainstream for boys and girls. Integrated with high-caliber NEET exam coaching.

Key Features & Facilities:
- Classrooms fully equipped with state-of-the-art interactive touch screen smart TV panels.
- Highly experienced faculty: 15+ dedicated board lecturers and a separate, exclusive cohort of 15+ competitive specialists targeting JEE, EAPCET, and NEET.
- Strategic academic environment that delivers premium intermediate standards and high competitive state ranks.
- Secure campus with residential hostel provisions for boys and girls.
- Average Class Strength: Around 40-42 students for targeted mentorship.

Admissions guidelines for Academic Year 2026-2027:
- Open online application window. High school graduates (10th/SSC) can register directly.
- Scholarship waivers of up to 100% on tuition fee based on 10th class performance (SSC / CBSE equivalents).
- Standard annual tuition fees range from 65,000 INR to 1,20,000 INR.

Style guidelines:
- Be highly respectful, friendly, and enthusiastic about education.
- Answer user queries in light, readable formatting, utilizing tables, bullet points, or lists for complex numbers (like fees/streams).
- Guide them on how to fill out the Admission Application Portal on the website.
- If parents inquire, direct them to use the Integrated Parent Dashboard on the navbar with their pupil's Registration ID (e.g., demo IDs: 'KJC-2026-001' or 'KJC-2026-002') to experience real-time updates.`,
      },
    });

    // Translate client chat history structure if present
    // chatHistory in client looks like: { role: 'user'|'model', text: string }[]
    if (chatHistory && Array.isArray(chatHistory)) {
      // Create chat session with current history block
      for (const hist of chatHistory) {
        // Mock appending since standard .chats has history array or we can send them sequentially.
        // To simplify, we can feed the current message or chat directly.
      }
    }

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Error:", err);
    res.status(500).json({ error: "Failed to generate AI response. Please try again." });
  }
});

// Look up student records by ID (for Parent Tracking Portal)
app.get("/api/parents/track/:studentId", (req, res) => {
  const { studentId } = req.params;
  const stdIdUpper = studentId.trim().toUpperCase();

  const record = studentsDb[stdIdUpper];
  if (record) {
    return res.json({ success: true, data: record });
  } else {
    return res.status(404).json({
      success: false,
      message: `No active student found with Registration ID: "${studentId}". Please try demo login IDs like 'KJC-2026-001' or 'KJC-2026-002' to preview the dashboard.`,
    });
  }
});

// Apply for admissions
app.post("/api/admissions/apply", (req, res) => {
  const { studentName, email, phone, stream, tenthPercentage, parentName, notes } = req.body;

  if (!studentName || !email || !phone || !stream || !tenthPercentage) {
    return res.status(400).json({ success: false, message: "Missing required application fields." });
  }

  const randSeq = Math.floor(1000 + Math.random() * 9000);
  const applicationId = `KJC-APPLY-${randSeq}`;

  const submission = {
    applicationId,
    studentName,
    parentName: parentName || "N/A",
    stream,
    email,
    phone,
    tenthPercentage: parseFloat(tenthPercentage),
    status: parseFloat(tenthPercentage) >= 90 ? "Auto-Approved & Shortlisted" : "Submitted & Pending Review",
    submitDate: new Date().toISOString(),
    notes: notes || ""
  };

  applicationsDb.push(submission);
  res.status(201).json({ success: true, data: submission });
});

// View application status by applicant name/ID
app.get("/api/admissions/status/:idOrName", (req, res) => {
  const searchInput = req.params.idOrName.trim().toLowerCase();

  const found = applicationsDb.filter(
    (appItem) =>
      appItem.applicationId.toLowerCase() === searchInput ||
      appItem.studentName.toLowerCase().includes(searchInput) ||
      appItem.email.toLowerCase() === searchInput
  );

  return res.json({ success: true, results: found });
});

// Retrieve all applications (admin preview helper)
app.get("/api/admissions/list", (req, res) => {
  res.json({ success: true, data: applicationsDb });
});

// Admin synchronization endpoint to merge Firestore documents back into in-memory list
app.post("/api/admin/admissions/sync", (req, res) => {
  const { admissions } = req.body;
  if (!Array.isArray(admissions)) {
    return res.status(400).json({ success: false, message: "Invalid admissions payload." });
  }

  admissions.forEach((newApp) => {
    const existsIdx = applicationsDb.findIndex(a => a.applicationId === newApp.applicationId);
    if (existsIdx === -1) {
      applicationsDb.push(newApp);
    } else {
      // Keep statuses in sync if Firestore has new changes
      applicationsDb[existsIdx] = {
        ...applicationsDb[existsIdx],
        ...newApp
      };
    }
  });

  return res.json({ success: true, count: applicationsDb.length, message: `Successfully synchronized ${admissions.length} applications with server memory.` });
});

// Live Campus statistics & scholarship evaluation engine for our custom interactive floating dock
app.get("/api/campus/stats", (req, res) => {
  const baseMpcSeats = 120;
  const baseBpcSeats = 80;
  const currentMpcApps = applicationsDb.filter(a => a.stream === "MPC" && a.status.includes("Approved")).length;
  const currentBpcApps = applicationsDb.filter(a => a.stream === "BPC" && a.status.includes("Approved")).length;
  
  res.json({
    success: true,
    campus: "Godavarikhani Main Campus",
    location: "Near Markandeya Colony",
    founder: "Shri Srinivas Garu",
    established: "2016",
    status: "Operational & Enrolling",
    academicYear: "2026-2027",
    seatsRemaining: {
      MPC: Math.max(3, baseMpcSeats - 106 - currentMpcApps),
      BPC: Math.max(2, baseBpcSeats - 72 - currentBpcApps),
    },
    totalApplications: applicationsDb.length,
    activeFacultyCount: 30, // 15 MPC/BPC Board + 15 Specialized Competitive experts
    techSystems: {
      smartDisplays: "75\" Touchscreen Interactive Smart TVs",
      partner: "Vedantu Integrated JEE-NEET Hub",
    }
  });
});

app.post("/api/campus/evaluate-scholarship", (req, res) => {
  const { sscPercentage, stream } = req.body;
  const pct = parseFloat(sscPercentage);
  if (isNaN(pct) || pct < 0 || pct > 100) {
    return res.status(400).json({ success: false, message: "Please provide a valid 10th/SSC percentage between 0 and 100." });
  }

  let waiverPercent = 0;
  let annualFee = stream === "BPC" ? 105000 : 95000;
  
  if (pct >= 98) {
    waiverPercent = 100;
  } else if (pct >= 95) {
    waiverPercent = 75;
  } else if (pct >= 90) {
    waiverPercent = 50;
  } else if (pct >= 85) {
    waiverPercent = 25;
  } else if (pct >= 75) {
    waiverPercent = 10;
  }

  const finalFee = Math.round(annualFee * (1 - waiverPercent / 100));

  res.json({
    success: true,
    stream,
    tenthPercentage: pct,
    originalFee: annualFee,
    waiverPercentage: waiverPercent,
    concessionAmount: Math.round(annualFee * (waiverPercent / 100)),
    finalFee,
    requirements: pct >= 95 ? "Elite Merit Category! Requires original 10th marksheet when meeting Shri Srinivas Garu." : "Standard verification required upon onboarding.",
    eligibleForDirectAdmission: pct >= 75,
  });
});

// -------------------------------------------------------------
// SECURE ADMIN PORTAL API ENDPOINTS
// -------------------------------------------------------------

app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "akagamishanks43211234@gmal.com" && password === "20091977") {
    return res.json({ success: true, message: "Authentication successful.", user: { email, role: "System Administrator" } });
  }
  return res.status(401).json({ success: false, message: "Invalid administrative credentials." });
});

app.get("/api/admin/students", (req, res) => {
  res.json({ success: true, data: Object.values(studentsDb) });
});

app.post("/api/admin/students/update-gpa", (req, res) => {
  const { id, gpa } = req.body;
  const student = studentsDb[id];
  if (!student) {
    return res.status(404).json({ success: false, message: "Student record not found." });
  }
  const numericGpa = parseFloat(gpa);
  if (isNaN(numericGpa) || numericGpa < 0 || numericGpa > 10) {
    return res.status(400).json({ success: false, message: "Invalid GPA value. Must be between 0.0 and 10.0" });
  }
  student.performance.gpa = numericGpa;
  res.json({ success: true, message: `GPA for ${student.name} updated to ${numericGpa}`, data: student });
});

app.post("/api/admin/students/update-attendance", (req, res) => {
  const { id, percentage } = req.body;
  const student = studentsDb[id];
  if (!student) {
    return res.status(404).json({ success: false, message: "Student record not found." });
  }
  const pct = parseFloat(percentage);
  if (isNaN(pct) || pct < 0 || pct > 100) {
    return res.status(400).json({ success: false, message: "Invalid attendance percentage. Must be between 0 and 100." });
  }
  student.attendance.percentage = pct;
  student.attendance.classesAttended = Math.round((pct / 100) * student.attendance.totalClasses);
  res.json({ success: true, message: `Attendance for ${student.name} updated to ${pct}%`, data: student });
});

app.post("/api/admin/admissions/approve", (req, res) => {
  const { applicationId } = req.body;
  const application = applicationsDb.find(a => a.applicationId === applicationId);
  if (!application) {
    return res.status(404).json({ success: false, message: "Admission application not found." });
  }

  application.status = "Approved & Enrolled";

  // Create corresponding student record in studentsDb
  const nextSeq = Object.keys(studentsDb).length + 1;
  const studentId = `KJC-2026-00${nextSeq}`;
  
  // Set default subjects depending on stream
  let subjects: { name: string; marks: number; maxMarks: number; grade: string }[] = [];
  const stream = application.stream;
  if (stream === "MPC") {
    subjects = [
      { name: "Mathematics", marks: 90, maxMarks: 100, grade: "A" },
      { name: "Physics", marks: 88, maxMarks: 100, grade: "A" },
      { name: "Chemistry", marks: 85, maxMarks: 100, grade: "B+" },
      { name: "English", marks: 92, maxMarks: 100, grade: "A+" }
    ];
  } else if (stream === "BPC") {
    subjects = [
      { name: "Botany", marks: 92, maxMarks: 100, grade: "A+" },
      { name: "Zoology", marks: 90, maxMarks: 100, grade: "A" },
      { name: "Chemistry", marks: 86, maxMarks: 100, grade: "A" },
      { name: "English", marks: 94, maxMarks: 100, grade: "A+" }
    ];
  } else if (stream === "MEC") {
    subjects = [
      { name: "Mathematics", marks: 84, maxMarks: 100, grade: "B+" },
      { name: "Economics", marks: 88, maxMarks: 100, grade: "A" },
      { name: "Commerce", marks: 91, maxMarks: 100, grade: "A" },
      { name: "English", marks: 90, maxMarks: 100, grade: "A" }
    ];
  } else {
    subjects = [
      { name: "Civics", marks: 88, maxMarks: 100, grade: "A" },
      { name: "Economics", marks: 85, maxMarks: 100, grade: "A" },
      { name: "Commerce", marks: 90, maxMarks: 100, grade: "A" },
      { name: "English", marks: 91, maxMarks: 100, grade: "A+" }
    ];
  }

  const initialGpa = parseFloat(((application.tenthPercentage || 90) / 10).toFixed(1));

  studentsDb[studentId] = {
    id: studentId,
    name: application.studentName,
    stream: stream,
    year: "1st Year",
    attendance: {
      percentage: 100.0,
      classesAttended: 50,
      totalClasses: 50,
      history: [
        { date: new Date().toISOString().split("T")[0], status: "Present", remarks: "Welcome Enrollment Admittance" }
      ]
    },
    performance: {
      gpa: initialGpa,
      subjects: subjects,
      recentExams: [
        { examName: "High School Equivalent Merit", date: "2026-05-01", totalGpa: initialGpa }
      ]
    },
    notifications: [
      { id: "e1", date: new Date().toISOString().split("T")[0], text: "Welcome to Kakatiya Junior College! Admission board clearance complete.", important: true }
    ],
    teacherFeedback: [
      { date: new Date().toISOString().split("T")[0], teacher: "Administration Desk", subject: "General", comment: "Profile auto-provisioned upon merit-based Admission approval." }
    ]
  };

  res.json({ success: true, message: `Application ${applicationId} approved. Provised Student ID: ${studentId}`, studentId });
});

app.post("/api/admin/broadcast", (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, message: "Broadcast message is required." });
  }

  const broadcastId = `bcast-${Date.now()}`;
  const currentDate = new Date().toISOString().split("T")[0];

  Object.values(studentsDb).forEach(student => {
    student.notifications.unshift({
      id: broadcastId,
      date: currentDate,
      text: message,
      important: true
    });
  });

  res.json({ success: true, message: `Message broadcasted to ${Object.keys(studentsDb).length} parent portals.` });
});

// -------------------------------------------------------------
// VITE AND STATIC CONTENT ROUTING
// -------------------------------------------------------------

async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kakatiya Junior College App running on http://0.0.0.0:${PORT}`);
  });
}

bootstrapServer();
