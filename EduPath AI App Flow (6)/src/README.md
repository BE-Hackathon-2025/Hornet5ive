**Problem Statement:**

Every year, 2 billion dollars quietly slip through the cracks of our HBCU education system. This is from the extra student loan debt that comes from one simple issue — poor academic planning. Imagine a student who misses a prerequisite or can’t get into a required class. That one mistake can delay graduation by a semester, sometimes even a full year. More tuition. More rent. More loans. Multiply that by millions of students across the country, and you get tens of billions wasted — not on learning, but on lost time.

What if we can reduce this waste by shortening the unnecessary time students spend in college?

**Solution:**
OnTrac AI is an AI-powered academic planning assistant that blends generative AI, predictive modeling, and real-time academic data to help students map the most efficient path to graduation. It analyzes historical patterns from students who successfully graduated on time, live course availability from the institution, and each student’s academic goals to create an optimized, adaptive graduation plan. The system uses generative reasoning to propose course sequences, NLP to understand student requests, and intelligent forecasting to adjust plans when schedules shift — recommending what classes to take, when to take them, and presenting alternative routes when new constraints appear.
Features of the App:
MVP:
Personalized academic roadmap generated through predictive modeling and generative planning to match each student’s target graduation date
Real-time alerts powered by monitoring models that detect schedule changes that affect staying on track
Smart Appointment Scheduler matches advisor availability with student needs
Scenario Explorer that uses generative simulations to project new timelines when a student adds interests or changes direction
Chatbot driven by advanced NLP and large language model technology for adjustments, questions, and guidance.
Stretch:
Scholarship opportunities based on academic profile, major, and eligibility patterns


**Project Value:**
Our target customers are college students at HBCUs, particularly freshmen and sophomores who are most at risk of falling behind due to missed prerequisites or poor academic planning. By using our AI-powered course roadmap, students can save an average of $15,000–$20,000 in tuition and living expenses by avoiding unnecessary extra semesters, and graduate up to a year earlier. For schools, this translates into higher on-time graduation rates, improved student retention, and stronger overall academic performance within their institutions.

**Tech Overview:**

OnTrac Tech Stack

Frontend Framework & Language
React (TypeScript/TSX) - Component-based UI framework
TypeScript - Type-safe JavaScript for better developer experience

Styling & UI
Tailwind CSS v4.0 - Utility-first CSS framework with custom design tokens
shadcn/ui - Pre-built accessible component library including:
40+ components (Button, Card, Dialog, Tabs, Alert, Calendar, etc.)
Built on Radix UI primitives (e.g., `@radix-ui/react-scroll-area@1.2.3`)
Custom CSS variables in `globals.css` for theming

AI & Machine Learning
Google Gemini 2.0 Flash (Experimental) - Primary AI engine via `@google/generative-ai`
Powers intelligent course recommendations
Drives OnTracBot chatbot conversations
Analyzes graduation paths and timelines
Generation config: temperature 0.7, topP 0.9, topK 40, max 2048 tokens
Fallback rule-based system for rate limit handling

Backend & Database
Supabase - Complete backend-as-a-service platform:
PostgreSQL database with `kv_store_fd43b014` table for key-value storage
Edge Functions (Deno runtime) serving a Hono web server at `/supabase/functions/server/`
Storage (for potential file/blob management)
Auth capabilities (ready for user authentication)
Hono - Fast web framework for edge functions (imported via `npm:hono`)
Deno runtime - Server-side JavaScript/TypeScript runtime

State Management & Data
React Hooks (useState, useEffect) for component state
Local state management (no Redux/Zustand - uses props & context)
CourseService - Abstraction layer for Supabase course data
Comprehensive course database: 360+ courses across 13 majors stored in Supabase

UI Components & Libraries
Lucide React - Icon library (GraduationCap, Sparkles, Brain, etc.)
Recharts - Data visualization for charts and graphs
Sonner@2.0.3 - Toast notifications
React Hook Form@7.55.0 - Form management (version-locked)
Motion/React (Framer Motion) - Animation library

Development Tools & Patterns
Component-driven architecture - 16+ feature components in `/components`
Service layer pattern - Separation of concerns with `/services` directory
Type safety - Centralized types in `/types/index.ts`
Mock data system - Fallback data in `/data` directory with 16 sample student profiles

Key Features Powered by Tech Stack
AI Recommendations - Gemini API analyzes student profiles for personalized course suggestions
Real-time Chat - OnTracBot uses Gemini for conversational academic advising


**Video Pitch:**
https://drive.google.com/file/d/1tKvUmq3xv0jCTNTz-wstWhDGq6eOQOyv/view?usp=sharing

**Demo Presentation:**
https://www.canva.com/design/DAG4EY4giss/dczI6NkQx5Lps9nQ0SnQKw/edit?utm_content=DAG4EY4giss&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton

**School Name:**
Alabama State University

**Team Name:**
Hornet 5ive

**Contributors:**
Oluwatosin Oyekeye
Antoine Edwards
Shawantae Ramnaught
Marcus Edwards
Jessica-Rita Ochuba
