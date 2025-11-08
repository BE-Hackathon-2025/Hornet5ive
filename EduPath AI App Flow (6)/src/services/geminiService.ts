/**
 * Google Gemini AI Service Integration
 * Uses Gemini 2.5 Flash for intelligent course recommendations and chatbot responses
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { StudentProfile, Course } from '../types';
import { getCoursesByMajor } from '../data/mockData';
import { CourseService } from './courseService';

// Initialize Gemini AI
const GEMINI_API_KEY = 'AIzaSyAnQ97tFIBr-HsS7Y5_PpiSKVWmGcP8aWc';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Use Gemini 2.5 Flash for fast, intelligent responses
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash-exp',
  generationConfig: {
    temperature: 0.7,
    topP: 0.9,
    topK: 40,
    maxOutputTokens: 2048,
  }
});

export interface GeminiCourseRecommendation {
  course: Course;
  score: number;
  reasoning: string[];
  geminiInsight: string;
  confidence: number;
}

/**
 * Generate AI-powered course recommendations using Gemini
 */
export async function generateGeminiCourseRecommendations(
  profile: StudentProfile,
  completedCourses: string[] = [],
  nextSemester: string = 'Fall'
): Promise<GeminiCourseRecommendation[]> {
  try {
    // Fetch comprehensive courses from Supabase
    let availableCourses = await CourseService.getCoursesByMajor(profile.major);
    
    // Fallback to mock data if Supabase fetch fails
    if (!availableCourses || availableCourses.length === 0) {
      console.log('Using fallback mock data for courses');
      availableCourses = getCoursesByMajor(profile.major);
    }
    
    const incompleteCourses = availableCourses.filter(
      c => !completedCourses.includes(c.id)
    );

    // Create detailed context for Gemini
    const prompt = `You are an expert academic advisor AI helping a ${profile.major} student plan their courses.

**Student Profile:**
- Name: ${profile.name}
- Major: ${profile.major}
- Class Standing: ${profile.classStanding}
- Workload Preference: ${profile.workloadPreference}
- Interests: ${profile.interests?.join(', ') || 'Not specified'}
- Career Goals: ${profile.constraints?.careerGoals || 'Not specified'}

**Completed Courses:** ${completedCourses.join(', ') || 'None yet'}

**Available Courses for ${nextSemester} Semester (showing ${Math.min(30, incompleteCourses.length)} of ${incompleteCourses.length} courses):**
${incompleteCourses.slice(0, 30).map((c, i) => 
  `${i + 1}. ${c.code} - ${c.name} (${c.credits} credits, ${c.difficulty || 'Intermediate'} difficulty)
     Prerequisites: ${c.prerequisites?.length > 0 ? c.prerequisites.join(', ') : 'None'}
     Category: ${c.category}${c.semesterOffered ? `
     Offered: ${c.semesterOffered.join(', ')}` : ''}${c.isBottleneck ? `
     ⚠️ BOTTLENECK COURSE` : ''}`
).join('\n')}

**Task:** Recommend the TOP 6-8 courses for ${nextSemester} ${new Date().getFullYear() + 1} semester.

**Consider:**
1. Prerequisites must be met (use completed courses list)
2. Semester availability (course must be offered in ${nextSemester})
3. Workload balance (mix difficulty levels, respect ${profile.workloadPreference} preference)
4. Bottleneck courses (prioritize courses that unlock other courses)
5. Career relevance (align with interests: ${profile.interests?.join(', ')})
6. Graduation requirements (major courses > GE > electives)
7. Typical ${profile.classStanding} progression

**Output Format (JSON):**
Provide a JSON array with exactly this structure:
[
  {
    "courseCode": "CS 101",
    "score": 95,
    "reasoning": ["Reason 1", "Reason 2", "Reason 3"],
    "insight": "One sentence Gemini insight about why this course is perfect for this student",
    "confidence": 95
  }
]

Provide ONLY the JSON array, no other text.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Parse Gemini's JSON response
    let geminiRecommendations;
    try {
      // Try to extract JSON from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        geminiRecommendations = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', text);
      // Fallback to rule-based if parsing fails
      return fallbackRecommendations(profile, incompleteCourses, completedCourses, nextSemester);
    }

    // Map Gemini recommendations to our course objects
    const recommendations: GeminiCourseRecommendation[] = [];
    
    for (const rec of geminiRecommendations) {
      const course = incompleteCourses.find(c => c.code === rec.courseCode);
      if (course) {
        recommendations.push({
          course,
          score: rec.score || 85,
          reasoning: rec.reasoning || ['AI recommended'],
          geminiInsight: rec.insight || 'Recommended by Gemini AI',
          confidence: rec.confidence || rec.score || 85,
        });
      }
    }

    return recommendations;

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes('429') || errorMessage.includes('Resource exhausted')) {
      console.warn('Gemini API rate limit reached. Using fallback recommendations.');
    } else {
      console.error('Gemini API Error:', error);
    }
    
    // Fallback to rule-based recommendations
    let availableCourses = await CourseService.getCoursesByMajor(profile.major);
    if (!availableCourses || availableCourses.length === 0) {
      availableCourses = getCoursesByMajor(profile.major);
    }
    const incompleteCourses = availableCourses.filter(
      c => !completedCourses.includes(c.id)
    );
    return fallbackRecommendations(profile, incompleteCourses, completedCourses, nextSemester);
  }
}

/**
 * Fallback rule-based recommendations if Gemini fails
 */
function fallbackRecommendations(
  profile: StudentProfile,
  courses: Course[],
  completedCourses: string[],
  nextSemester: string
): GeminiCourseRecommendation[] {
  return courses
    .filter(c => {
      // Check prerequisites
      if (c.prerequisites && c.prerequisites.length > 0) {
        return c.prerequisites.every(prereq => completedCourses.includes(prereq));
      }
      return true;
    })
    .filter(c => c.semesterOffered?.includes(nextSemester))
    .slice(0, 8)
    .map((course, index) => ({
      course,
      score: 90 - index * 5,
      reasoning: [
        'Prerequisites met',
        `Available in ${nextSemester}`,
        course.category === 'Major' ? 'Core major requirement' : 'Supports degree progress',
      ],
      geminiInsight: 'Recommended based on your academic profile and prerequisites.',
      confidence: 85 - index * 3,
    }));
}

/**
 * Generate chatbot response using Gemini
 */
export async function generateGeminiChatResponse(
  userMessage: string,
  profile: StudentProfile,
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<{
  response: string;
  suggestions: string[];
  intent: string;
}> {
  try {
    // Build conversation context
    const historyContext = conversationHistory
      .slice(-6) // Last 6 messages for context
      .map(msg => `${msg.role}: ${msg.content}`)
      .join('\n');

    const prompt = `You are EduBot, an intelligent academic advisor AI assistant for ${profile.name}, a ${profile.classStanding} ${profile.major} major at ${profile.school}.

**Student Context:**
- Major: ${profile.major}
- Class Standing: ${profile.classStanding}
- Workload Preference: ${profile.workloadPreference}
- Interests: ${profile.interests?.join(', ') || 'General'}

**Conversation History:**
${historyContext}

**Current User Message:** ${userMessage}

**Your Role:**
- Provide helpful, personalized academic guidance
- Be conversational, friendly, and encouraging
- Give specific, actionable advice
- Reference the student's major and interests when relevant
- Keep responses concise (2-4 paragraphs max)

**Response Format:**
Provide your response in JSON format:
{
  "response": "Your conversational response here (use \\n for line breaks, use emojis sparingly)",
  "suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3"],
  "intent": "one of: course_planning, schedule_help, career_guidance, prerequisites, graduation_timeline, general_question, advisor_prep"
}

Provide ONLY the JSON object, no other text.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Parse JSON response
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          response: parsed.response || "I'm here to help with your academic planning!",
          suggestions: parsed.suggestions || ["Tell me more", "Show recommendations", "Help me plan"],
          intent: parsed.intent || 'general_question',
        };
      }
    } catch (parseError) {
      console.error('Failed to parse Gemini chat response:', text);
    }

    // Fallback response
    return {
      response: text || "I understand. How can I help you with your academic planning?",
      suggestions: ["Plan my semester", "Course recommendations", "Career advice"],
      intent: 'general_question',
    };

  } catch (error) {
    console.error('Gemini Chat API Error:', error);
    
    // Check if it's a rate limit error (429)
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes('429') || errorMessage.includes('Resource exhausted')) {
      return {
        response: "⚠️ I've reached my rate limit for now due to high usage. Don't worry though!\n\nI can still help you with:\n• Course planning and scheduling\n• Understanding prerequisites\n• Graduation timeline questions\n• Academic advice\n\nPlease try again in a few moments, or I can provide rule-based recommendations without AI for now. What would you like help with?",
        suggestions: ["Get rule-based recommendations", "Plan my schedule", "Check prerequisites"],
        intent: 'general_question',
      };
    }
    
    return {
      response: "I'm having trouble connecting to my AI brain right now, but I'm still here to help! Could you rephrase your question or try asking about course planning, prerequisites, or graduation timelines?",
      suggestions: ["Plan my next semester", "Check prerequisites", "Graduation timeline"],
      intent: 'general_question',
    };
  }
}

/**
 * Analyze graduation path using Gemini
 */
export async function analyzeGraduationPathWithGemini(
  profile: StudentProfile,
  completedCourses: string[],
  targetGraduationDate?: string
): Promise<{
  analysis: string;
  recommendations: string[];
  estimatedSemesters: number;
  risks: string[];
}> {
  try {
    // Fetch courses from Supabase
    let allCourses = await CourseService.getCoursesByMajor(profile.major);
    if (!allCourses || allCourses.length === 0) {
      allCourses = getCoursesByMajor(profile.major);
    }
    const remainingCourses = allCourses.filter(c => !completedCourses.includes(c.id));
    const totalCreditsRemaining = remainingCourses.reduce((sum, c) => sum + c.credits, 0);

    const prompt = `As an academic advisor AI, analyze the graduation path for this student:

**Student Profile:**
- Major: ${profile.major}
- Class Standing: ${profile.classStanding}
- Completed Courses: ${completedCourses.length} courses
- Remaining Credits: ${totalCreditsRemaining} credits
- Workload Preference: ${profile.workloadPreference}
${targetGraduationDate ? `- Target Graduation: ${targetGraduationDate}` : ''}

**Remaining Courses:**
${remainingCourses.slice(0, 30).map(c => 
  `- ${c.code}: ${c.name} (${c.credits}cr, ${c.difficulty}) ${c.isBottleneck ? '[BOTTLENECK]' : ''}`
).join('\n')}

**Task:** Provide a comprehensive graduation path analysis.

**Output Format (JSON):**
{
  "analysis": "2-3 paragraph analysis of their graduation timeline, bottlenecks, and overall path",
  "recommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3", "Recommendation 4"],
  "estimatedSemesters": 6,
  "risks": ["Risk 1", "Risk 2"]
}

Provide ONLY the JSON object.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        analysis: parsed.analysis || '',
        recommendations: parsed.recommendations || [],
        estimatedSemesters: parsed.estimatedSemesters || Math.ceil(totalCreditsRemaining / 15),
        risks: parsed.risks || [],
      };
    }

    throw new Error('No valid JSON in response');

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes('429') || errorMessage.includes('Resource exhausted')) {
      console.warn('Gemini API rate limit reached. Using fallback graduation analysis.');
    } else {
      console.error('Gemini Graduation Analysis Error:', error);
    }
    
    let allCourses = await CourseService.getCoursesByMajor(profile.major);
    if (!allCourses || allCourses.length === 0) {
      allCourses = getCoursesByMajor(profile.major);
    }
    const remainingCourses = allCourses.filter(c => !completedCourses.includes(c.id));
    const totalCreditsRemaining = remainingCourses.reduce((sum, c) => sum + c.credits, 0);
    
    return {
      analysis: `Based on your ${profile.major} major and ${totalCreditsRemaining} remaining credits, you're on track for graduation.`,
      recommendations: [
        'Focus on bottleneck courses first',
        'Maintain consistent course load',
        'Consider summer sessions if needed',
      ],
      estimatedSemesters: Math.ceil(totalCreditsRemaining / 15),
      risks: ['Course availability', 'Prerequisite chains'],
    };
  }
}

/**
 * Generate general AI content using Gemini
 */
export async function generateContent(prompt: string): Promise<string> {
  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini Content Generation Error:', error);
    throw error;
  }
}

export const GeminiService = {
  generateCourseRecommendations: generateGeminiCourseRecommendations,
  generateChatResponse: generateGeminiChatResponse,
  analyzeGraduationPath: analyzeGraduationPathWithGemini,
  generateContent: generateContent,
};

export default GeminiService;
