import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { COMPREHENSIVE_COURSES } from "./courseData.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize course data on startup
async function initializeCourseData() {
  try {
    console.log('Initializing course database...');
    
    // Store courses for each major
    for (const [major, courses] of Object.entries(COMPREHENSIVE_COURSES)) {
      const key = `courses:${major}`;
      await kv.set(key, courses);
      console.log(`Stored ${courses.length} courses for ${major}`);
    }
    
    // Store list of all majors
    const majors = Object.keys(COMPREHENSIVE_COURSES);
    await kv.set('majors:list', majors);
    console.log(`Stored ${majors.length} majors`);
    
    console.log('Course database initialization complete!');
  } catch (error) {
    console.error('Error initializing course data:', error);
  }
}

// Initialize data on startup
initializeCourseData();

// Health check endpoint
app.get("/make-server-fd43b014/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all courses for a specific major
app.get("/make-server-fd43b014/courses/:major", async (c) => {
  try {
    const major = c.req.param('major');
    const key = `courses:${major}`;
    const courses = await kv.get(key);
    
    if (!courses) {
      return c.json({ error: 'Major not found' }, 404);
    }
    
    return c.json({ major, courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return c.json({ error: 'Failed to fetch courses' }, 500);
  }
});

// Get all available majors
app.get("/make-server-fd43b014/majors", async (c) => {
  try {
    const majors = await kv.get('majors:list');
    return c.json({ majors: majors || [] });
  } catch (error) {
    console.error('Error fetching majors:', error);
    return c.json({ error: 'Failed to fetch majors' }, 500);
  }
});

// Get specific course by ID
app.get("/make-server-fd43b014/course/:major/:courseId", async (c) => {
  try {
    const major = c.req.param('major');
    const courseId = c.req.param('courseId');
    const key = `courses:${major}`;
    const courses = await kv.get(key);
    
    if (!courses) {
      return c.json({ error: 'Major not found' }, 404);
    }
    
    const course = courses.find((c: any) => c.id === courseId);
    
    if (!course) {
      return c.json({ error: 'Course not found' }, 404);
    }
    
    return c.json({ course });
  } catch (error) {
    console.error('Error fetching course:', error);
    return c.json({ error: 'Failed to fetch course' }, 500);
  }
});

// Search courses across all majors
app.get("/make-server-fd43b014/courses/search/:query", async (c) => {
  try {
    const query = c.req.param('query').toLowerCase();
    const majors = await kv.get('majors:list');
    const results: any[] = [];
    
    for (const major of (majors || [])) {
      const key = `courses:${major}`;
      const courses = await kv.get(key);
      
      if (courses) {
        const matchingCourses = courses.filter((course: any) => 
          course.name.toLowerCase().includes(query) ||
          course.code.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query)
        );
        
        results.push(...matchingCourses.map((c: any) => ({ ...c, major })));
      }
    }
    
    return c.json({ query, results, count: results.length });
  } catch (error) {
    console.error('Error searching courses:', error);
    return c.json({ error: 'Failed to search courses' }, 500);
  }
});

Deno.serve(app.fetch);