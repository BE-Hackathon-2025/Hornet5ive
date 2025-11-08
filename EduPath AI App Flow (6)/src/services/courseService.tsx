import { projectId, publicAnonKey } from '../utils/supabase/info';

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  category: string;
  prerequisites: string[];
  difficulty: string;
}

class CourseServiceClass {
  private baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-fd43b014`;

  // Fetch all courses for a specific major from Supabase
  async getCoursesByMajor(major: string): Promise<Course[]> {
    try {
      const response = await fetch(`${this.baseUrl}/courses/${encodeURIComponent(major)}`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        console.error(`Failed to fetch courses for ${major}:`, response.statusText);
        return [];
      }

      const data = await response.json();
      return data.courses || [];
    } catch (error) {
      console.error(`Error fetching courses for ${major}:`, error);
      return [];
    }
  }

  // Fetch all available majors
  async getAllMajors(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/majors`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        console.error('Failed to fetch majors:', response.statusText);
        return [];
      }

      const data = await response.json();
      return data.majors || [];
    } catch (error) {
      console.error('Error fetching majors:', error);
      return [];
    }
  }

  // Get a specific course by major and course ID
  async getCourse(major: string, courseId: string): Promise<Course | null> {
    try {
      const response = await fetch(
        `${this.baseUrl}/course/${encodeURIComponent(major)}/${encodeURIComponent(courseId)}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        console.error(`Failed to fetch course ${courseId}:`, response.statusText);
        return null;
      }

      const data = await response.json();
      return data.course || null;
    } catch (error) {
      console.error(`Error fetching course ${courseId}:`, error);
      return null;
    }
  }

  // Search courses across all majors
  async searchCourses(query: string): Promise<Course[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/courses/search/${encodeURIComponent(query)}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        console.error('Failed to search courses:', response.statusText);
        return [];
      }

      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error searching courses:', error);
      return [];
    }
  }
}

export const CourseService = new CourseServiceClass();
