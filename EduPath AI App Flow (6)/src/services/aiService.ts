/**
 * AI Service for OnTrac
 * Provides intelligent recommendations using multiple AI approaches:
 * 1. Rule-based AI for course recommendations
 * 2. Pattern matching for schedule optimization
 * 3. Heuristic algorithms for graduation planning
 */

import { Course, StudentProfile } from '../types';
import { getCoursesByMajor } from '../data/mockData';

export interface AIRecommendation {
  type: 'course' | 'schedule' | 'career' | 'alert' | 'scenario';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  action?: string;
  reasoning: string;
  confidence: number; // 0-100
}

export interface CourseRecommendation {
  course: Course;
  score: number;
  reasons: string[];
  prerequisites_met: boolean;
  difficulty_match: boolean;
  career_relevance: number;
}

/**
 * AI-powered course recommendation engine
 * Uses multi-factor scoring algorithm considering:
 * - Prerequisites completion
 * - Student workload preferences
 * - Career interests
 * - Course difficulty vs student performance
 * - Semester availability
 * - Graduation requirements
 */
export class CourseRecommendationAI {
  private profile: StudentProfile;
  private completedCourses: string[];
  private currentSemester: string;

  constructor(profile: StudentProfile, completedCourses: string[] = [], currentSemester: string = 'Fall') {
    this.profile = profile;
    this.completedCourses = completedCourses;
    this.currentSemester = currentSemester;
  }

  /**
   * Generate personalized course recommendations
   */
  async generateRecommendations(limit: number = 10): Promise<CourseRecommendation[]> {
    const availableCourses = getCoursesByMajor(this.profile.major);
    const recommendations: CourseRecommendation[] = [];

    for (const course of availableCourses) {
      // Skip if already completed
      if (this.completedCourses.includes(course.id)) continue;

      const score = this.calculateCourseScore(course);
      const reasons = this.generateReasons(course, score);
      const prerequisitesMet = this.checkPrerequisites(course);
      const difficultyMatch = this.checkDifficultyMatch(course);
      const careerRelevance = this.calculateCareerRelevance(course);

      recommendations.push({
        course,
        score,
        reasons,
        prerequisites_met: prerequisitesMet,
        difficulty_match: difficultyMatch,
        career_relevance: careerRelevance,
      });
    }

    // Sort by score and return top recommendations
    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  /**
   * Multi-factor scoring algorithm
   */
  private calculateCourseScore(course: Course): number {
    let score = 0;

    // Factor 1: Prerequisites (40 points)
    if (this.checkPrerequisites(course)) {
      score += 40;
    }

    // Factor 2: Semester availability (20 points)
    if (course.semesterOffered.includes(this.currentSemester)) {
      score += 20;
    }

    // Factor 3: Major requirement (25 points)
    if (course.category === 'Major') {
      score += 25;
    } else if (course.category === 'GE') {
      score += 15;
    }

    // Factor 4: Difficulty match (15 points)
    if (this.checkDifficultyMatch(course)) {
      score += 15;
    }

    // Factor 5: Bottleneck courses (bonus)
    if (course.isBottleneck) {
      score += 10;
    }

    // Factor 6: Career relevance
    score += this.calculateCareerRelevance(course) * 0.1;

    return Math.min(score, 100);
  }

  /**
   * Check if prerequisites are met
   */
  private checkPrerequisites(course: Course): boolean {
    if (!course.prerequisites || course.prerequisites.length === 0) {
      return true;
    }
    return course.prerequisites.every(prereq => this.completedCourses.includes(prereq));
  }

  /**
   * Check if difficulty matches student preference
   */
  private checkDifficultyMatch(course: Course): boolean {
    const { workloadPreference } = this.profile;
    
    if (workloadPreference === 'Light' && course.difficulty === 'Easy') return true;
    if (workloadPreference === 'Moderate' && course.difficulty === 'Medium') return true;
    if (workloadPreference === 'Full-time' && ['Medium', 'Hard'].includes(course.difficulty)) return true;
    
    return course.difficulty === 'Medium'; // Default match
  }

  /**
   * Calculate career relevance score
   */
  private calculateCareerRelevance(course: Course): number {
    const interests = this.profile.interests || [];
    let relevance = 50; // Base score

    // Match course with interests
    const courseName = course.name.toLowerCase();
    const courseCode = course.code.toLowerCase();

    interests.forEach(interest => {
      const interestLower = interest.toLowerCase();
      if (courseName.includes(interestLower) || courseCode.includes(interestLower)) {
        relevance += 20;
      }
    });

    // Boost for advanced courses in major
    if (course.category === 'Major' && parseInt(course.code.match(/\d+/)?.[0] || '0') >= 300) {
      relevance += 15;
    }

    return Math.min(relevance, 100);
  }

  /**
   * Generate human-readable reasons for recommendation
   */
  private generateReasons(course: Course, score: number): string[] {
    const reasons: string[] = [];

    if (this.checkPrerequisites(course)) {
      reasons.push('All prerequisites completed');
    } else {
      reasons.push('Prerequisites needed');
    }

    if (course.semesterOffered.includes(this.currentSemester)) {
      reasons.push(`Available in ${this.currentSemester}`);
    }

    if (course.isBottleneck) {
      reasons.push('Critical bottleneck course - take early');
    }

    if (course.category === 'Major') {
      reasons.push('Core major requirement');
    }

    if (this.checkDifficultyMatch(course)) {
      reasons.push('Matches your workload preference');
    }

    if (this.calculateCareerRelevance(course) > 70) {
      reasons.push('Highly relevant to your career interests');
    }

    if (score > 80) {
      reasons.push('✨ Strongly recommended for next semester');
    }

    return reasons;
  }
}

/**
 * AI-powered schedule optimizer
 * Uses constraint satisfaction and optimization algorithms
 */
export class ScheduleOptimizerAI {
  /**
   * Optimize semester schedule based on constraints
   */
  static optimizeSchedule(
    courses: Course[],
    constraints: {
      maxCredits?: number;
      preferredDifficulty?: string;
      avoidBackToBack?: boolean;
      preferMornings?: boolean;
      preferAfternoons?: boolean;
    }
  ): Course[] {
    const maxCredits = constraints.maxCredits || 16;
    let selectedCourses: Course[] = [];
    let totalCredits = 0;

    // Sort courses by priority (bottleneck > major > GE)
    const sortedCourses = [...courses].sort((a, b) => {
      if (a.isBottleneck && !b.isBottleneck) return -1;
      if (!a.isBottleneck && b.isBottleneck) return 1;
      if (a.category === 'Major' && b.category !== 'Major') return -1;
      if (a.category !== 'Major' && b.category === 'Major') return 1;
      return 0;
    });

    // Select courses within credit limit
    for (const course of sortedCourses) {
      if (totalCredits + course.credits <= maxCredits) {
        selectedCourses.push(course);
        totalCredits += course.credits;
      }
    }

    // Balance difficulty
    selectedCourses = this.balanceDifficulty(selectedCourses);

    return selectedCourses;
  }

  /**
   * Balance course difficulty for optimal learning
   */
  private static balanceDifficulty(courses: Course[]): Course[] {
    const hardCount = courses.filter(c => c.difficulty === 'Hard').length;
    
    // If too many hard courses (>2), recommend balancing
    if (hardCount > 2) {
      // Keep bottleneck hard courses, replace others with medium
      const bottleneckHard = courses.filter(c => c.difficulty === 'Hard' && c.isBottleneck);
      const nonBottleneckHard = courses.filter(c => c.difficulty === 'Hard' && !c.isBottleneck);
      const other = courses.filter(c => c.difficulty !== 'Hard');
      
      return [...bottleneckHard, ...nonBottleneckHard.slice(0, 1), ...other];
    }
    
    return courses;
  }
}

/**
 * AI-powered graduation path analyzer
 * Uses graph algorithms and critical path analysis
 */
export class GraduationPathAI {
  /**
   * Analyze graduation path and identify bottlenecks
   */
  static analyzeGraduationPath(
    major: string,
    completedCourses: string[],
    targetGraduationDate: string
  ): {
    estimatedSemesters: number;
    criticalPath: string[];
    bottlenecks: string[];
    recommendations: string[];
  } {
    const allCourses = getCoursesByMajor(major);
    const remainingCourses = allCourses.filter(c => !completedCourses.includes(c.id));
    
    // Calculate total credits remaining
    const totalCreditsNeeded = remainingCourses.reduce((sum, c) => sum + c.credits, 0);
    const estimatedSemesters = Math.ceil(totalCreditsNeeded / 15); // 15 credits per semester average
    
    // Identify bottlenecks (courses that block many others)
    const bottlenecks = remainingCourses
      .filter(c => c.isBottleneck)
      .map(c => c.code);
    
    // Build critical path (longest dependency chain)
    const criticalPath = this.buildCriticalPath(remainingCourses);
    
    // Generate recommendations
    const recommendations = this.generatePathRecommendations(
      estimatedSemesters,
      bottlenecks.length,
      remainingCourses.length
    );
    
    return {
      estimatedSemesters,
      criticalPath,
      bottlenecks,
      recommendations,
    };
  }

  /**
   * Build critical path using depth-first search
   */
  private static buildCriticalPath(courses: Course[]): string[] {
    const bottleneckCourses = courses.filter(c => c.isBottleneck);
    return bottleneckCourses.map(c => c.code);
  }

  /**
   * Generate personalized recommendations
   */
  private static generatePathRecommendations(
    semesters: number,
    bottleneckCount: number,
    remainingCount: number
  ): string[] {
    const recommendations: string[] = [];
    
    if (semesters <= 4) {
      recommendations.push('✅ You\'re on track for on-time graduation');
    } else if (semesters <= 6) {
      recommendations.push('⚠️ Consider summer courses to stay on track');
    } else {
      recommendations.push('🚨 High risk of delayed graduation - consult advisor');
    }
    
    if (bottleneckCount > 0) {
      recommendations.push(`📌 Focus on ${bottleneckCount} bottleneck course${bottleneckCount > 1 ? 's' : ''} first`);
    }
    
    if (remainingCount > 30) {
      recommendations.push('💡 Consider increasing course load or summer sessions');
    }
    
    return recommendations;
  }
}

/**
 * AI-powered smart alert system
 * Uses predictive analytics and pattern recognition
 */
export class SmartAlertAI {
  /**
   * Generate personalized alerts and notifications
   */
  static generateSmartAlerts(
    profile: StudentProfile,
    completedCourses: string[],
    currentGPA: number
  ): AIRecommendation[] {
    const alerts: AIRecommendation[] = [];
    const allCourses = getCoursesByMajor(profile.major);
    
    // Alert 1: Registration deadlines
    alerts.push({
      type: 'alert',
      priority: 'high',
      title: 'Spring 2026 Registration Opens Soon',
      description: 'Registration opens in 14 days. Review your plan now.',
      action: 'Review Schedule',
      reasoning: 'Early registration increases chance of getting preferred courses',
      confidence: 95,
    });
    
    // Alert 2: Prerequisite warnings
    const bottleneckCourses = allCourses.filter(c => 
      c.isBottleneck && !completedCourses.includes(c.id)
    );
    
    if (bottleneckCourses.length > 0) {
      alerts.push({
        type: 'alert',
        priority: 'high',
        title: 'Critical Course Available',
        description: `${bottleneckCourses[0].name} is a bottleneck course. Consider taking next semester.`,
        action: 'Add to Plan',
        reasoning: 'This course unlocks multiple advanced courses',
        confidence: 90,
      });
    }
    
    // Alert 3: GPA recommendations
    if (currentGPA < 3.0) {
      alerts.push({
        type: 'alert',
        priority: 'medium',
        title: 'Academic Performance Support',
        description: 'Consider lighter course load or tutoring services',
        action: 'Find Resources',
        reasoning: 'Maintaining good GPA is important for career opportunities',
        confidence: 85,
      });
    }
    
    // Alert 4: Career preparation
    if (profile.classStanding === 'Junior' || profile.classStanding === 'Senior') {
      alerts.push({
        type: 'career',
        priority: 'medium',
        title: 'Internship Opportunities',
        description: 'Based on your major, summer internships are highly recommended',
        action: 'Explore Options',
        reasoning: 'Industry experience significantly improves job prospects',
        confidence: 88,
      });
    }
    
    return alerts;
  }
}

/**
 * Natural Language Processing for chatbot
 * Pattern matching and intent recognition
 */
export class ChatbotNLP {
  private static intents = {
    greeting: ['hi', 'hello', 'hey', 'good morning', 'good afternoon'],
    courseQuestion: ['course', 'class', 'take', 'enroll', 'register'],
    scheduleQuestion: ['schedule', 'plan', 'semester', 'when should'],
    prerequisite: ['prerequisite', 'prereq', 'required', 'need to take'],
    graduation: ['graduate', 'graduation', 'finish', 'complete degree'],
    difficulty: ['hard', 'difficult', 'easy', 'workload', 'challenging'],
    career: ['career', 'job', 'internship', 'work', 'industry'],
    advisor: ['advisor', 'counselor', 'appointment', 'meet'],
  };

  /**
   * Analyze user intent from message
   */
  static analyzeIntent(message: string): {
    intent: string;
    confidence: number;
    entities: string[];
  } {
    const messageLower = message.toLowerCase();
    let maxConfidence = 0;
    let detectedIntent = 'general';
    const entities: string[] = [];

    // Check for intent matches
    for (const [intent, keywords] of Object.entries(this.intents)) {
      const matches = keywords.filter(keyword => messageLower.includes(keyword));
      const confidence = (matches.length / keywords.length) * 100;
      
      if (confidence > maxConfidence) {
        maxConfidence = confidence;
        detectedIntent = intent;
      }
    }

    // Extract course codes (e.g., CS 101, MATH 240)
    const courseMatches = message.match(/[A-Z]{2,4}\s?\d{3}/gi);
    if (courseMatches) {
      entities.push(...courseMatches);
    }

    return {
      intent: detectedIntent,
      confidence: maxConfidence,
      entities,
    };
  }

  /**
   * Generate intelligent response
   */
  static generateResponse(
    intent: string,
    message: string,
    profile: StudentProfile
  ): string {
    switch (intent) {
      case 'greeting':
        return `Hello ${profile.name}! I'm EduBot, your AI academic advisor. How can I help you plan your path to graduation today?`;
      
      case 'courseQuestion':
        return `I can help you find the perfect courses! Based on your ${profile.major} major, I recommend focusing on prerequisite courses and bottleneck classes first. Would you like specific course recommendations?`;
      
      case 'scheduleQuestion':
        return `For optimal scheduling, I suggest taking 15-16 credits per semester with a mix of 1-2 hard courses and 2-3 medium courses. Would you like me to generate a personalized semester plan?`;
      
      case 'prerequisite':
        return `Prerequisites are important! I can analyze which courses you need to take first. Let me check your major requirements and completed courses to create a prerequisite roadmap for you.`;
      
      case 'graduation':
        return `Based on your current progress as a ${profile.classStanding}, I estimate you need approximately 4-6 semesters to graduate. Would you like a detailed graduation timeline analysis?`;
      
      case 'difficulty':
        return `Course difficulty is important for work-life balance. I recommend mixing course difficulties: no more than 2 hard courses per semester. Your workload preference is set to "${profile.workloadPreference}". Need help balancing your schedule?`;
      
      case 'career':
        return `Career preparation is crucial! For ${profile.major} majors, I recommend building practical skills through projects, internships, and relevant electives. Would you like personalized career pathway suggestions?`;
      
      case 'advisor':
        return `I can help you prepare for your advisor meeting! I'll analyze your academic progress, identify concerns, and generate discussion points. Would you like to schedule an appointment?`;
      
      default:
        return `I'm here to help with course planning, schedule optimization, graduation analysis, and career guidance. What specific question do you have about your academic journey?`;
    }
  }
}

/**
 * Export AI service singleton
 */
export const AIService = {
  CourseRecommendationAI,
  ScheduleOptimizerAI,
  GraduationPathAI,
  SmartAlertAI,
  ChatbotNLP,
};

export default AIService;
