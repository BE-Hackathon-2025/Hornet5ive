/**
 * Course Data Loader - fetches courses from Supabase with fallback to mock data
 */
import { Course } from '../types';
import { CourseService } from '../services/courseService';
import { getCoursesByMajor as getMockCourses } from './mockData';

// Cache to avoid repeated API calls
const courseCache: Map<string, { courses: Course[]; timestamp: number }> = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Get courses for a major from Supabase (with caching and fallback)
 */
export async function getCoursesByMajorEnhanced(major: string): Promise<Course[]> {
  // Check cache first
  const cached = courseCache.get(major);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.courses;
  }

  try {
    // Try to fetch from Supabase
    const supabaseCourses = await CourseService.getCoursesByMajor(major);
    
    if (supabaseCourses && supabaseCourses.length > 0) {
      // Enrich Supabase courses with additional metadata
      const enrichedCourses = supabaseCourses.map(course => ({
        ...course,
        semesterOffered: course.semesterOffered || ['Fall', 'Spring'], // Default to both semesters
        isBottleneck: course.isBottleneck || false,
      }));
      
      // Cache the result
      courseCache.set(major, {
        courses: enrichedCourses,
        timestamp: Date.now(),
      });
      
      console.log(`Loaded ${enrichedCourses.length} courses from Supabase for ${major}`);
      return enrichedCourses;
    }
  } catch (error) {
    console.error(`Error loading courses from Supabase for ${major}:`, error);
  }

  // Fallback to mock data
  console.log(`Using fallback mock data for ${major}`);
  const mockCourses = getMockCourses(major);
  
  courseCache.set(major, {
    courses: mockCourses,
    timestamp: Date.now(),
  });
  
  return mockCourses;
}

/**
 * Pre-load courses for all majors (call this on app startup)
 */
export async function preloadAllCourses(): Promise<void> {
  try {
    const majors = await CourseService.getAllMajors();
    
    if (majors && majors.length > 0) {
      console.log(`Pre-loading courses for ${majors.length} majors...`);
      
      // Load courses for all majors in parallel
      await Promise.all(
        majors.map(major => getCoursesByMajorEnhanced(major))
      );
      
      console.log('All courses pre-loaded successfully!');
    }
  } catch (error) {
    console.error('Error pre-loading courses:', error);
  }
}

/**
 * Clear the course cache (useful for testing or force refresh)
 */
export function clearCourseCache(): void {
  courseCache.clear();
  console.log('Course cache cleared');
}
