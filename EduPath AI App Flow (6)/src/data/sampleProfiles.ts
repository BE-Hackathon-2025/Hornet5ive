import { StudentProfile } from '../types';

export interface SampleStudentProfile extends StudentProfile {
  completedCourses: string[];
  currentCourses: string[];
  gpa: number;
}

/**
 * Sample student profiles for different majors and class standings
 * These profiles include realistic course completion histories for dynamic Gemini recommendations
 */

// COMPUTER SCIENCE STUDENTS

export const freshmanCS: SampleStudentProfile = {
  name: 'Alex Chen',
  school: 'University of Technology',
  major: 'Computer Science',
  classStanding: 'Freshman',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2028',
  constraints: {
    workHours: '10 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Artificial Intelligence', 'Web Development', 'Mobile Apps'],
  completedCourses: ['cs101', 'math141', 'engl101'], // Just started, completed first semester
  currentCourses: ['cs102', 'math142', 'comm107', 'hist101'],
  gpa: 3.7,
};

export const sophomoreCS: SampleStudentProfile = {
  name: 'Sarah Johnson',
  school: 'University of Technology',
  major: 'Computer Science',
  classStanding: 'Sophomore',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2027',
  constraints: {
    workHours: '15 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Machine Learning', 'Data Science', 'Cybersecurity'],
  completedCourses: [
    'cs101', 'cs102', 'cs201', 'cs210', 'cs220', 
    'math141', 'math142', 'math251', 
    'engl101', 'comm107', 'hist101', 'psyc101', 'phys201'
  ],
  currentCourses: ['cs202', 'cs230', 'stat250', 'math252'],
  gpa: 3.5,
};

export const juniorCS: SampleStudentProfile = {
  name: 'Marcus Williams',
  school: 'University of Technology',
  major: 'Computer Science',
  classStanding: 'Junior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2026',
  constraints: {
    workHours: '20 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Cloud Computing', 'DevOps', 'Software Engineering'],
  completedCourses: [
    'cs101', 'cs102', 'cs201', 'cs202', 'cs210', 'cs220', 'cs230', 'cs240', 'cs250',
    'cs301', 'cs310', 'math141', 'math142', 'math251', 'math252',
    'stat250', 'engl101', 'comm107', 'hist101', 'psyc101', 'phys201'
  ],
  currentCourses: ['cs320', 'cs330', 'cs350', 'cs360'],
  gpa: 3.8,
};

export const seniorCS: SampleStudentProfile = {
  name: 'Emily Rodriguez',
  school: 'University of Technology',
  major: 'Computer Science',
  classStanding: 'Senior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2025',
  constraints: {
    workHours: '25 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Artificial Intelligence', 'Computer Vision', 'Robotics'],
  completedCourses: [
    'cs101', 'cs102', 'cs201', 'cs202', 'cs210', 'cs220', 'cs230', 'cs240', 'cs250',
    'cs301', 'cs310', 'cs320', 'cs330', 'cs340', 'cs350', 'cs360', 'cs370', 'cs380',
    'math141', 'math142', 'math251', 'math252', 'stat250',
    'engl101', 'comm107', 'hist101', 'psyc101', 'phys201'
  ],
  currentCourses: ['cs390', 'cs401', 'cs420', 'cs490'],
  gpa: 3.9,
};

// DATA SCIENCE STUDENTS

export const freshmanDS: SampleStudentProfile = {
  name: 'Jordan Lee',
  school: 'University of Technology',
  major: 'Data Science',
  classStanding: 'Freshman',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2028',
  constraints: {
    workHours: '10 hours/week',
    athletePractice: true,
    commuter: false,
    accommodations: '',
  },
  interests: ['Statistics', 'Data Visualization', 'Business Analytics'],
  completedCourses: ['ds101', 'math141', 'engl101'],
  currentCourses: ['cs102', 'math142', 'comm107', 'hist101'],
  gpa: 3.6,
};

export const sophomoreDS: SampleStudentProfile = {
  name: 'Priya Patel',
  school: 'University of Technology',
  major: 'Data Science',
  classStanding: 'Sophomore',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2027',
  constraints: {
    workHours: '12 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Machine Learning', 'Big Data', 'Predictive Analytics'],
  completedCourses: [
    'ds101', 'ds201', 'ds202', 'ds210', 'ds220',
    'cs102', 'cs201', 'math141', 'math142', 'math251',
    'stat250', 'engl101', 'comm107'
  ],
  currentCourses: ['ds301', 'ds320', 'stat350'],
  gpa: 3.7,
};

export const juniorDS: SampleStudentProfile = {
  name: 'Tyler Kim',
  school: 'University of Technology',
  major: 'Data Science',
  classStanding: 'Junior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2026',
  constraints: {
    workHours: '15 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Deep Learning', 'Natural Language Processing', 'Computer Vision'],
  completedCourses: [
    'ds101', 'ds201', 'ds202', 'ds210', 'ds220', 'ds301', 'ds310', 'ds320', 'ds330',
    'cs102', 'cs201', 'math141', 'math142', 'math251',
    'stat250', 'stat350', 'engl101', 'comm107'
  ],
  currentCourses: ['ds340', 'ds350', 'ds360', 'ds370'],
  gpa: 3.8,
};

export const seniorDS: SampleStudentProfile = {
  name: 'Maya Thompson',
  school: 'University of Technology',
  major: 'Data Science',
  classStanding: 'Senior',
  workloadPreference: 'Part-time',
  targetGraduationDate: 'May 2025',
  constraints: {
    workHours: '30 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['AI Ethics', 'Business Intelligence', 'Recommendation Systems'],
  completedCourses: [
    'ds101', 'ds201', 'ds202', 'ds210', 'ds220', 'ds301', 'ds310', 'ds320', 'ds330',
    'ds340', 'ds350', 'ds360', 'ds370', 'ds380', 'ds390', 'ds401', 'ds410',
    'cs102', 'cs201', 'math141', 'math142', 'math251',
    'stat250', 'stat350', 'engl101', 'comm107'
  ],
  currentCourses: ['ds420', 'ds490'],
  gpa: 3.9,
};

// BUSINESS STUDENTS

export const freshmanBUS: SampleStudentProfile = {
  name: 'Jessica Martinez',
  school: 'University of Technology',
  major: 'Business',
  classStanding: 'Freshman',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2028',
  constraints: {
    workHours: '15 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Marketing', 'Entrepreneurship', 'Finance'],
  completedCourses: ['bus101', 'math120', 'engl101'],
  currentCourses: ['bus201', 'bus250', 'comm107', 'psyc101'],
  gpa: 3.5,
};

export const sophomoreBUS: SampleStudentProfile = {
  name: 'David Anderson',
  school: 'University of Technology',
  major: 'Business',
  classStanding: 'Sophomore',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2027',
  constraints: {
    workHours: '20 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Investment Banking', 'Corporate Finance', 'Analytics'],
  completedCourses: [
    'bus101', 'bus201', 'bus202', 'bus210', 'bus220', 'bus230', 'bus240',
    'bus250', 'bus251', 'math120', 'engl101', 'comm107', 'psyc101'
  ],
  currentCourses: ['bus301', 'bus310', 'bus340'],
  gpa: 3.6,
};

export const juniorBUS: SampleStudentProfile = {
  name: 'Amanda Foster',
  school: 'University of Technology',
  major: 'Business',
  classStanding: 'Junior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2026',
  constraints: {
    workHours: '10 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Digital Marketing', 'E-commerce', 'Social Media Strategy'],
  completedCourses: [
    'bus101', 'bus201', 'bus202', 'bus210', 'bus220', 'bus230', 'bus240',
    'bus250', 'bus251', 'bus301', 'bus310', 'bus320', 'bus330', 'bus340',
    'math120', 'engl101', 'comm107', 'psyc101'
  ],
  currentCourses: ['bus350', 'bus360', 'bus370', 'bus380'],
  gpa: 3.7,
};

export const seniorBUS: SampleStudentProfile = {
  name: 'Chris Taylor',
  school: 'University of Technology',
  major: 'Business',
  classStanding: 'Senior',
  workloadPreference: 'Part-time',
  targetGraduationDate: 'May 2025',
  constraints: {
    workHours: '35 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Strategic Management', 'Supply Chain', 'International Business'],
  completedCourses: [
    'bus101', 'bus201', 'bus202', 'bus210', 'bus220', 'bus230', 'bus240',
    'bus250', 'bus251', 'bus301', 'bus310', 'bus320', 'bus330', 'bus340',
    'bus350', 'bus360', 'bus370', 'bus380', 'bus390', 'bus401', 'bus410',
    'math120', 'engl101', 'comm107', 'psyc101'
  ],
  currentCourses: ['bus490'],
  gpa: 3.8,
};

// PSYCHOLOGY STUDENTS

export const freshmanPSYC: SampleStudentProfile = {
  name: 'Olivia Brown',
  school: 'University of Technology',
  major: 'Psychology',
  classStanding: 'Freshman',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2028',
  constraints: {
    workHours: '10 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: 'Extra time on exams',
  },
  interests: ['Clinical Psychology', 'Counseling', 'Mental Health'],
  completedCourses: ['psyc101', 'biol101', 'engl101'],
  currentCourses: ['psyc201', 'psyc210', 'comm107', 'hist101'],
  gpa: 3.6,
};

export const sophomorePSYC: SampleStudentProfile = {
  name: 'Noah Davis',
  school: 'University of Technology',
  major: 'Psychology',
  classStanding: 'Sophomore',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2027',
  constraints: {
    workHours: '12 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Neuropsychology', 'Cognitive Science', 'Research'],
  completedCourses: [
    'psyc101', 'psyc201', 'psyc210', 'psyc220', 'psyc230', 'psyc240', 'psyc250',
    'biol101', 'engl101', 'comm107', 'hist101'
  ],
  currentCourses: ['psyc260', 'psyc270', 'psyc301'],
  gpa: 3.7,
};

export const juniorPSYC: SampleStudentProfile = {
  name: 'Sophia Wilson',
  school: 'University of Technology',
  major: 'Psychology',
  classStanding: 'Junior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2026',
  constraints: {
    workHours: '15 hours/week',
    athletePractice: false,
    commuter: true,
    accommodations: '',
  },
  interests: ['Industrial-Organizational Psychology', 'Human Resources', 'Workplace Behavior'],
  completedCourses: [
    'psyc101', 'psyc201', 'psyc210', 'psyc220', 'psyc230', 'psyc240', 'psyc250',
    'psyc260', 'psyc270', 'psyc301', 'psyc310', 'psyc320',
    'biol101', 'engl101', 'comm107', 'hist101'
  ],
  currentCourses: ['psyc330', 'psyc340', 'psyc350', 'psyc360'],
  gpa: 3.8,
};

export const seniorPSYC: SampleStudentProfile = {
  name: 'Ethan Garcia',
  school: 'University of Technology',
  major: 'Psychology',
  classStanding: 'Senior',
  workloadPreference: 'Full-time',
  targetGraduationDate: 'May 2025',
  constraints: {
    workHours: '20 hours/week',
    athletePractice: false,
    commuter: false,
    accommodations: '',
  },
  interests: ['Clinical Practice', 'Therapy', 'Child Development'],
  completedCourses: [
    'psyc101', 'psyc201', 'psyc210', 'psyc220', 'psyc230', 'psyc240', 'psyc250',
    'psyc260', 'psyc270', 'psyc301', 'psyc310', 'psyc320', 'psyc330', 'psyc340',
    'psyc350', 'psyc360', 'psyc370', 'psyc380', 'psyc390',
    'biol101', 'engl101', 'comm107', 'hist101'
  ],
  currentCourses: ['psyc490'],
  gpa: 3.9,
};

/**
 * Get all sample profiles
 */
export const ALL_SAMPLE_PROFILES: SampleStudentProfile[] = [
  freshmanCS, sophomoreCS, juniorCS, seniorCS,
  freshmanDS, sophomoreDS, juniorDS, seniorDS,
  freshmanBUS, sophomoreBUS, juniorBUS, seniorBUS,
  freshmanPSYC, sophomorePSYC, juniorPSYC, seniorPSYC,
];

/**
 * Get sample profile by major and class standing
 */
export function getSampleProfile(major: string, classStanding: string): SampleStudentProfile | undefined {
  return ALL_SAMPLE_PROFILES.find(
    profile => profile.major === major && profile.classStanding === classStanding
  );
}

/**
 * Get all profiles for a specific major
 */
export function getProfilesByMajor(major: string): SampleStudentProfile[] {
  return ALL_SAMPLE_PROFILES.filter(profile => profile.major === major);
}
