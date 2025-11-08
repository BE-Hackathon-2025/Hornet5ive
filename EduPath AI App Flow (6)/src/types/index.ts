export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  prerequisites: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  semesterOffered: ('Fall' | 'Spring' | 'Summer')[];
  category: 'Major' | 'GE' | 'Elective' | 'Minor';
  isBottleneck?: boolean;
}

export interface ScheduledCourse extends Course {
  semester: string;
  grade?: string;
  status: 'completed' | 'enrolled' | 'planned';
}

export interface Semester {
  id: string;
  term: 'Fall' | 'Spring' | 'Summer';
  year: number;
  courses: ScheduledCourse[];
  credits: number;
}

export interface StudentProfile {
  name: string;
  school: string;
  major: string;
  classStanding: 'Freshman' | 'Sophomore' | 'Junior' | 'Senior';
  workloadPreference: 'Full-time' | 'Part-time' | 'Max hours';
  targetGraduationDate?: string;
  constraints: {
    workHours?: string;
    athletePractice?: boolean;
    commuter?: boolean;
    accommodations?: string;
    careerGoals?: string;
  };
  interests: string[];
  completedCourses?: string[];
  currentCourses?: string[];
  gpa?: number;
}

export interface DegreeRequirements {
  major: string;
  totalCredits: number;
  majorCredits: number;
  geCredits: number;
  electiveCredits: number;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  impact: {
    graduationDate: string;
    additionalSemesters: number;
    creditsAdded: number;
  };
}

export interface AdvisorAnnotation {
  id: string;
  semesterId: string;
  courseId?: string;
  text: string;
  type: 'comment' | 'concern' | 'suggestion';
  createdBy: string;
  createdAt: Date;
}

export interface AdvisorApproval {
  semesterId: string;
  status: 'pending' | 'approved' | 'needs-revision';
  approvedBy?: string;
  approvedAt?: Date;
  notes?: string;
}

export interface AIAdvisingNote {
  id: string;
  category: 'concern' | 'recommendation' | 'milestone' | 'risk';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  actionItems?: string[];
}

export interface SharedPlan {
  id: string;
  studentName: string;
  studentId: string;
  sharedAt: Date;
  expiresAt?: Date;
  annotations: AdvisorAnnotation[];
  approvals: AdvisorApproval[];
  aiNotes: AIAdvisingNote[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export interface CareerPathway {
  id: string;
  title: string;
  description: string;
  careers: string[];
  recommendedCourses: Course[];
  minors?: string[];
  certificates?: string[];
  skills: string[];
  extracurriculars: {
    clubs?: string[];
    research?: string[];
    internships?: string[];
  };
}

export interface Alert {
  id: string;
  type: 'urgent' | 'warning' | 'info' | 'success';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  action?: {
    label: string;
    type: 'fix' | 'view' | 'schedule';
  };
  courseId?: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Appointment {
  id: string;
  advisorName: string;
  advisorTitle: string;
  date: Date;
  duration: number;
  location: string;
  type: 'in-person' | 'virtual' | 'phone';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface TimeSlot {
  start: Date;
  end: Date;
  available: boolean;
}
