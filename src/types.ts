export interface SubjectGrade {
  name: string;
  marks: number;
  maxMarks: number;
  grade: string;
}

export interface ExamHistoryItem {
  examName: string;
  date: string;
  totalGpa: number;
}

export interface AttendanceHistory {
  date: string;
  status: "Present" | "Absent";
  remarks?: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  stream: "MPC" | "BPC" | "MEC" | "CEC";
  year: "1st Year" | "2nd Year";
  attendance: {
    percentage: number;
    classesAttended: number;
    totalClasses: number;
    history: AttendanceHistory[];
  };
  performance: {
    gpa: number;
    subjects: SubjectGrade[];
    recentExams: ExamHistoryItem[];
  };
  notifications: {
    id: string;
    date: string;
    text: string;
    important: boolean;
  }[];
  teacherFeedback: {
    date: string;
    teacher: string;
    subject: string;
    comment: string;
  }[];
}

export interface ApplicationSubmission {
  applicationId: string;
  studentName: string;
  parentName: string;
  stream: "MPC" | "BPC" | "MEC" | "CEC";
  email: string;
  phone: string;
  tenthPercentage: number;
  status: string;
  submitDate: string;
  notes?: string;
}

export interface FacultyMember {
  name: string;
  role: string;
  department: string;
  education: string;
  experience: string;
  imageSeed: string; // Used to seed custom modern avatar gradients
  bio: string;
}
