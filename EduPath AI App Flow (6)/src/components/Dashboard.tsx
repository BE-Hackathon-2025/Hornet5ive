import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { StudentProfile, DegreeRequirements, Alert as AlertType, Course } from '../types';
import { SemesterPlanner } from './SemesterPlanner';
import { AdvisorScheduling } from './AdvisorScheduling';
import { AlertCenter } from './AlertCenter';
import { ProfileSettings } from './ProfileSettings';
import { ScenarioPlanner } from './ScenarioPlanner';
import { ScholarshipOpportunities } from './ScholarshipOpportunities';
import { getCoursesByMajor } from '../data/mockData';
import { getCoursesByMajorEnhanced } from '../data/courseLoader';
import { toast } from 'sonner@2.0.3';
import { 
  GraduationCap, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  BookOpen,
  Target,
  Sparkles,
  Users,
  Bell,
  Compass,
  CalendarCheck,
  Settings,
  X,
  Clock,
  Award
} from 'lucide-react';

interface DashboardProps {
  profile: StudentProfile;
  requirements: DegreeRequirements;
  onNavigate: (view: string) => void;
  onProfileUpdate?: (profile: StudentProfile) => void;
}

// Helper function to get time ago string
function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

// Helper function to calculate total credits from course IDs
function calculateCredits(courseIds: string[], allCourses: Course[]): number {
  return courseIds.reduce((total, courseId) => {
    const course = allCourses.find(c => c.id === courseId);
    return total + (course?.credits || 0);
  }, 0);
}

// Helper function to determine current semester
function getCurrentSemester(): { term: string; year: number } {
  const now = new Date();
  const month = now.getMonth(); // 0-11
  const year = now.getFullYear();
  
  // Rough semester determination
  // Fall: Aug-Dec (months 7-11)
  // Spring: Jan-May (months 0-4)
  // Summer: Jun-Jul (months 5-6)
  
  if (month >= 7) {
    return { term: 'Fall', year };
  } else if (month >= 5) {
    return { term: 'Summer', year };
  } else {
    return { term: 'Spring', year };
  }
}

// Helper function to get next semester
function getNextSemester(current: { term: string; year: number }): { term: string; year: number } {
  if (current.term === 'Spring') {
    return { term: 'Fall', year: current.year };
  } else if (current.term === 'Summer') {
    return { term: 'Fall', year: current.year };
  } else {
    return { term: 'Spring', year: current.year + 1 };
  }
}

// Helper function to calculate projected graduation
function calculateProjectedGraduation(
  completedCredits: number,
  totalCredits: number,
  workloadPreference: string,
  classStanding: string
): string {
  const remainingCredits = totalCredits - completedCredits;
  const creditsPerSemester = workloadPreference === 'Part-time' ? 9 : workloadPreference === 'Max hours' ? 18 : 15;
  const semestersRemaining = Math.ceil(remainingCredits / creditsPerSemester);
  
  const currentSemester = getCurrentSemester();
  let graduationYear = currentSemester.year;
  let graduationTerm = currentSemester.term;
  
  // Add remaining semesters
  for (let i = 0; i < semestersRemaining; i++) {
    const next = getNextSemester({ term: graduationTerm, year: graduationYear });
    graduationTerm = next.term;
    graduationYear = next.year;
  }
  
  return `${graduationTerm} ${graduationYear}`;
}

// Helper function to check if prerequisites are met
function prerequisitesMet(courseId: string, course: Course, completedCourses: string[]): boolean {
  if (!course.prerequisites || course.prerequisites.length === 0) return true;
  return course.prerequisites.every(prereq => completedCourses.includes(prereq));
}

// Helper function to get available courses for next semester
function getAvailableNextSemesterCourses(
  allCourses: Course[],
  completedCourses: string[],
  currentCourses: string[],
  nextSemesterTerm: string
): Course[] {
  return allCourses.filter(course => {
    // Not already completed or enrolled
    if (completedCourses.includes(course.id) || currentCourses.includes(course.id)) {
      return false;
    }
    
    // Prerequisites met
    if (!prerequisitesMet(course.id, course, completedCourses)) {
      return false;
    }
    
    // Offered in next semester
    if (!course.semesterOffered.includes(nextSemesterTerm as any)) {
      return false;
    }
    
    return true;
  });
}

// Helper function to generate personalized alerts
function generatePersonalizedAlerts(
  profile: StudentProfile,
  completedCredits: number,
  totalCredits: number,
  currentCourses: Course[],
  availableNextSemesterCourses: Course[]
): AlertType[] {
  const alerts: AlertType[] = [];
  const currentSemester = getCurrentSemester();
  const nextSemester = getNextSemester(currentSemester);
  
  // Alert 0: CS 310 seat available (if CS 310 is available next semester and not completed)
  const cs310Course = availableNextSemesterCourses.find(c => c.code === 'CS 310' || c.id === 'cs310');
  if (cs310Course) {
    alerts.push({
      id: 'alert-cs310-seat',
      type: 'urgent',
      priority: 'high',
      title: 'CS 310 Seat Available!',
      description: `A seat just opened in CS 310 Section 02 (Tu/Th 1:00-2:15pm). This is a critical prerequisite course.`,
      action: {
        label: 'Register Now',
        type: 'fix',
      },
      courseId: 'cs310',
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      isRead: false,
    });
  }
  
  // Alert 1: Bottleneck course available
  const bottleneckAvailable = availableNextSemesterCourses.find(c => c.isBottleneck);
  if (bottleneckAvailable) {
    alerts.push({
      id: 'alert-bottleneck',
      type: 'warning',
      priority: 'high',
      title: `${bottleneckAvailable.code} Available Next Semester!`,
      description: `This is a bottleneck course that unlocks many other courses. Consider prioritizing it for ${nextSemester.term} ${nextSemester.year}.`,
      action: {
        label: 'View Prerequisites',
        type: 'view',
      },
      courseId: bottleneckAvailable.id,
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      isRead: false,
    });
  }
  
  // Alert 2: Registration period approaching (if in certain months)
  const month = new Date().getMonth();
  if (month === 3 || month === 10) { // April or November (typical registration months)
    alerts.push({
      id: 'alert-registration',
      type: 'warning',
      priority: 'high',
      title: `${nextSemester.term} ${nextSemester.year} Registration Opens Soon`,
      description: `Registration for next semester opens in a few days. Start planning your schedule now to get your preferred courses.`,
      action: {
        label: 'Plan Schedule',
        type: 'view',
      },
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      isRead: false,
    });
  }
  
  // Alert 3: Progress milestone
  const progressPercent = (completedCredits / totalCredits) * 100;
  if (progressPercent >= 25 && progressPercent < 30) {
    alerts.push({
      id: 'alert-milestone',
      type: 'success',
      priority: 'medium',
      title: '🎉 Quarter of the Way There!',
      description: `You've completed ${progressPercent.toFixed(0)}% of your degree requirements. Keep up the great work!`,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      isRead: false,
    });
  } else if (progressPercent >= 50 && progressPercent < 55) {
    alerts.push({
      id: 'alert-milestone',
      type: 'success',
      priority: 'medium',
      title: '🎉 Halfway to Graduation!',
      description: `You've completed ${progressPercent.toFixed(0)}% of your degree requirements. You're doing amazing!`,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      isRead: false,
    });
  } else if (progressPercent >= 75 && progressPercent < 80) {
    alerts.push({
      id: 'alert-milestone',
      type: 'success',
      priority: 'medium',
      title: '🎉 Three-Quarters Complete!',
      description: `You've completed ${progressPercent.toFixed(0)}% of your degree requirements. The finish line is in sight!`,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      isRead: false,
    });
  }
  
  // Alert 4: Advisor meeting recommendation for juniors/seniors
  if (profile.classStanding === 'Junior' || profile.classStanding === 'Senior') {
    alerts.push({
      id: 'alert-advisor',
      type: 'info',
      priority: 'medium',
      title: 'Consider Scheduling an Advisor Meeting',
      description: `As a ${profile.classStanding}, it's a good time to discuss graduation requirements and post-graduation plans with your advisor.`,
      action: {
        label: 'Schedule Meeting',
        type: 'schedule',
      },
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      isRead: false,
    });
  }
  
  // Alert 5: Workload warning
  if (currentCourses.length >= 6) {
    alerts.push({
      id: 'alert-workload',
      type: 'warning',
      priority: 'medium',
      title: 'Heavy Course Load Detected',
      description: `You're taking ${currentCourses.length} courses this semester. Make sure to manage your time effectively and seek help if needed.`,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      isRead: false,
    });
  }
  
  return alerts;
}

export function Dashboard({ profile, requirements, onNavigate, onProfileUpdate }: DashboardProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [showScholarships, setShowScholarships] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);

  // Load courses from Supabase or fallback
  useEffect(() => {
    const loadCourses = async () => {
      setIsLoadingCourses(true);
      try {
        const courses = await getCoursesByMajorEnhanced(profile.major);
        setAllCourses(courses);
      } catch (error) {
        console.error('Error loading courses:', error);
        // Fallback to mock data
        const mockCourses = getCoursesByMajor(profile.major);
        setAllCourses(mockCourses);
      } finally {
        setIsLoadingCourses(false);
      }
    };
    loadCourses();
  }, [profile.major]);

  // Calculate actual stats from profile - memoize to prevent infinite loops
  // Use JSON.stringify for stable array comparison
  const completedCourses = useMemo(() => profile.completedCourses || [], [JSON.stringify(profile.completedCourses)]);
  const currentCourses = useMemo(() => profile.currentCourses || [], [JSON.stringify(profile.currentCourses)]);
  const completedCredits = useMemo(() => 
    calculateCredits(completedCourses, allCourses), 
    [completedCourses, allCourses]
  );
  const progressPercent = (completedCredits / requirements.totalCredits) * 100;
  const projectedGraduation = useMemo(() => 
    calculateProjectedGraduation(
      completedCredits, 
      requirements.totalCredits, 
      profile.workloadPreference,
      profile.classStanding
    ), 
    [completedCredits, requirements.totalCredits, profile.workloadPreference, profile.classStanding]
  );
  const currentGPA = profile.gpa || 0.0;

  // Get current and next semester info
  const currentSemester = getCurrentSemester();
  const nextSemester = getNextSemester(currentSemester);

  // Get current semester courses (actual courses being taken)
  const currentSemesterCourses = useMemo(() => {
    return allCourses.filter(c => currentCourses.includes(c.id));
  }, [allCourses, currentCourses]);

  // Get available next semester courses
  const availableNextSemesterCourses = useMemo(() => {
    return getAvailableNextSemesterCourses(
      allCourses,
      completedCourses,
      currentCourses,
      nextSemester.term
    );
  }, [allCourses, completedCourses, currentCourses, nextSemester.term]);

  // Select top recommended courses for next semester (prioritize bottlenecks and major courses)
  const recommendedNextSemesterCourses = useMemo(() => {
    const bottlenecks = availableNextSemesterCourses.filter(c => c.isBottleneck);
    const majorCourses = availableNextSemesterCourses.filter(c => c.category === 'Major' && !c.isBottleneck);
    const otherCourses = availableNextSemesterCourses.filter(c => c.category !== 'Major');
    
    return [...bottlenecks, ...majorCourses, ...otherCourses].slice(0, 4);
  }, [availableNextSemesterCourses]);

  // Generate personalized alerts
  const [alerts, setAlerts] = useState<AlertType[]>([]);

  useEffect(() => {
    if (!isLoadingCourses && allCourses.length > 0) {
      // Compute current semester courses
      const currCourses = allCourses.filter(c => currentCourses.includes(c.id));
      
      // Compute available next semester courses
      const nextSemInfo = getNextSemester(getCurrentSemester());
      const availCourses = getAvailableNextSemesterCourses(
        allCourses,
        completedCourses,
        currentCourses,
        nextSemInfo.term
      );
      
      const personalizedAlerts = generatePersonalizedAlerts(
        profile,
        completedCredits,
        requirements.totalCredits,
        currCourses,
        availCourses
      );
      setAlerts(personalizedAlerts);
    }
  }, [isLoadingCourses, allCourses, completedCourses, currentCourses, profile, completedCredits, requirements.totalCredits]);

  // Handle alert actions
  const handleAlertAction = (alertId: string, actionType: string) => {
    const alert = alerts.find(a => a.id === alertId);
    if (!alert) return;

    if (actionType === 'fix' && alert.courseId) {
      const course = allCourses.find(c => c.id === alert.courseId);
      if (course) {
        toast.success(`Successfully registered for ${course.code}!`, {
          description: `The course has been added to your ${nextSemester.term} ${nextSemester.year} schedule.`,
        });
        setAlerts(prev => prev.filter(a => a.id !== alertId));
      }
    } else if (actionType === 'schedule') {
      onNavigate('scheduling');
    } else if (actionType === 'view') {
      if (alert.id.includes('bottleneck')) {
        onNavigate('prerequisites');
      } else if (alert.id.includes('registration')) {
        onNavigate('planner');
      } else {
        onNavigate('alerts');
      }
    } else {
      onNavigate('alerts');
    }
  };

  // Dismiss an alert
  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
    toast.info('Alert dismissed');
  };

  const handleSaveProfile = (updatedProfile: StudentProfile) => {
    if (onProfileUpdate) {
      onProfileUpdate(updatedProfile);
    }
  };

  // Show settings view if settings is open
  if (showSettings) {
    return (
      <ProfileSettings
        profile={profile}
        onSave={handleSaveProfile}
        onClose={() => setShowSettings(false)}
      />
    );
  }

  return (
    <div className="space-y-4 md:space-y-6 px-4 md:px-6 lg:px-8 py-4 md:py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1">
          <h1 className="flex items-center gap-2 mb-2 flex-wrap">
            <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 shrink-0" />
            <span className="break-words">Welcome back, {profile.name}</span>
          </h1>
          <p className="text-gray-600 flex flex-wrap items-center gap-1 sm:gap-2 text-sm sm:text-base">
            <span>{profile.major}</span>
            <span className="hidden sm:inline">•</span>
            <span className="sm:hidden">/</span>
            <span>{profile.classStanding}</span>
            <span className="hidden sm:inline">•</span>
            <span className="sm:hidden">/</span>
            <span>{profile.school}</span>
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {profile.completedCourses && profile.completedCourses.length > 0 && (
              <Badge variant="outline" className="text-xs sm:text-sm">
                <BookOpen className="h-3 w-3 mr-1" />
                {profile.completedCourses.length} Courses Completed
              </Badge>
            )}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="shrink-0 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-full">
              <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-purple-200 hover:border-purple-400 transition-colors">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name)}&backgroundColor=7c3aed`} alt={profile.name} />
                <AvatarFallback className="bg-purple-600 text-white">
                  {profile.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => setShowSettings(true)}>
              <Settings className="h-4 w-4 mr-2" />
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShowScholarships(true)}>
              <Award className="h-4 w-4 mr-2" />
              Scholarship Opportunities
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <CardDescription className="text-xs sm:text-sm">Degree Progress</CardDescription>
            <CardTitle className="text-lg sm:text-xl md:text-2xl">{completedCredits}/{requirements.totalCredits}</CardTitle>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <Progress value={progressPercent} className="h-2" />
            <p className="text-xs sm:text-sm text-gray-600 mt-2">{progressPercent.toFixed(0)}% Complete</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <CardDescription className="text-xs sm:text-sm">Current GPA</CardDescription>
            <CardTitle className="text-lg sm:text-xl md:text-2xl">{currentGPA}</CardTitle>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
              <span className="text-xs sm:text-sm text-green-600">+0.12 from last semester</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <CardDescription className="text-xs sm:text-sm">Projected Graduation</CardDescription>
            <CardTitle className="text-lg sm:text-xl md:text-2xl">{projectedGraduation}</CardTitle>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
              <span className="text-xs sm:text-sm text-gray-600">On track</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <CardDescription className="text-xs sm:text-sm">Next Semester</CardDescription>
            <CardTitle className="text-lg sm:text-xl md:text-2xl">Fall 2025</CardTitle>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600" />
              <span className="text-xs sm:text-sm text-gray-600">4 courses planned</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabbed Navigation Menu */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-5 w-full gap-1">
          <TabsTrigger value="overview" className="text-xs sm:text-sm px-2 sm:px-4">
            <span className="hidden md:inline">Overview</span>
            <span className="md:hidden truncate">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="planner" className="text-xs sm:text-sm px-1 sm:px-2 md:px-4">
            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 md:mr-2 shrink-0" />
            <span className="hidden md:inline">Planner</span>
          </TabsTrigger>
          <TabsTrigger value="scheduling" className="text-xs sm:text-sm px-1 sm:px-2 md:px-4">
            <CalendarCheck className="h-3 w-3 sm:h-4 sm:w-4 md:mr-2 shrink-0" />
            <span className="hidden md:inline">Schedule</span>
          </TabsTrigger>
          <TabsTrigger value="alerts" className="text-xs sm:text-sm px-1 sm:px-2 md:px-4">
            <Bell className="h-3 w-3 sm:h-4 sm:w-4 md:mr-2 shrink-0" />
            <span className="hidden md:inline">Alerts</span>
            <Badge variant="destructive" className="ml-0.5 md:ml-2 text-[10px] h-4 px-1 shrink-0">{alerts.filter(a => !a.isRead).length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="scenarios" className="text-xs sm:text-sm px-1 sm:px-2 md:px-4">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 md:mr-2 shrink-0" />
            <span className="hidden md:inline truncate">Scenarios</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 md:space-y-6 mt-4 md:mt-6">

      {/* Alert Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Left: Next Semester Courses */}
        <Card>
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <div>
              <CardTitle className="flex flex-wrap items-center gap-2 text-base sm:text-lg md:text-xl">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 shrink-0" />
                <span>Next Semester Plan</span>
                <Badge className="bg-green-100 text-green-800 text-xs">Spring 2026</Badge>
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm mt-1">Courses you're planning to take</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            <div className="space-y-2 md:space-y-3">
              {recommendedNextSemesterCourses.map((course, index) => (
                <div 
                  key={course.id}
                  className={`flex flex-col sm:flex-row items-start justify-between p-3 border rounded-lg ${
                    index === 0 ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex-1 w-full">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <BookOpen className={`h-3 w-3 sm:h-4 sm:w-4 ${index === 0 ? 'text-blue-600' : 'text-gray-600'}`} />
                      <span className={`text-sm sm:text-base ${index === 0 ? 'text-blue-900' : ''}`}>{course.code}</span>
                      <Badge variant="outline" className="text-[10px] sm:text-xs">{course.credits} credits</Badge>
                    </div>
                    <p className={`text-xs sm:text-sm ${index === 0 ? 'text-blue-800' : 'text-gray-700'}`}>{course.name}</p>
                    <p className={`text-[10px] sm:text-xs mt-1 ${index === 0 ? 'text-blue-600' : 'text-gray-600'}`}>
                      {index === 0 ? 'Tu/Th 1:00-2:15pm' : index === 1 ? 'MWF 10:00-10:50am' : index === 2 ? 'MW 2:00-3:15pm' : 'Tu/Th 11:00-12:15pm'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right: Important Alerts */}
        <Card>
          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
            <div>
              <CardTitle className="flex flex-wrap items-center gap-2 text-base sm:text-lg md:text-xl">
                <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
                <span>Important Alerts</span>
                {alerts.filter(a => !a.isRead && a.priority === 'high').length > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {alerts.filter(a => !a.isRead && a.priority === 'high').length}
                  </Badge>
                )}
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm mt-1">Critical notifications requiring attention</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-4 md:px-6">
            {alerts.filter(a => a.priority === 'high' && !a.isRead).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Bell className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm">No urgent alerts at this time</p>
                <p className="text-xs mt-1">You're all caught up! 🎉</p>
              </div>
            ) : (
              <div className="space-y-2 md:space-y-3">
                {alerts
                  .filter(a => a.priority === 'high' && !a.isRead)
                  .slice(0, 2)
                  .map((alert) => {
                    const alertStyles = {
                      urgent: {
                        border: 'border-red-200',
                        bg: 'bg-red-50',
                        text: 'text-red-900',
                        textSecondary: 'text-red-800',
                        timestamp: 'text-red-600',
                        icon: 'text-red-600',
                        buttonClass: 'bg-red-600 hover:bg-red-700',
                      },
                      warning: {
                        border: 'border-orange-200',
                        bg: 'bg-orange-50',
                        text: 'text-orange-900',
                        textSecondary: 'text-orange-800',
                        timestamp: 'text-orange-600',
                        icon: 'text-orange-600',
                        buttonClass: 'border-orange-600 text-orange-900 hover:bg-orange-100',
                      },
                    };

                    const style = alertStyles[alert.type as 'urgent' | 'warning'] || alertStyles.warning;
                    const timeAgo = getTimeAgo(alert.timestamp);

                    return (
                      <Alert key={alert.id} className={`${style.border} ${style.bg} relative`}>
                        <AlertTriangle className={`h-3 w-3 sm:h-4 sm:w-4 ${style.icon}`} />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 h-6 w-6 hover:bg-black/5"
                          onClick={() => dismissAlert(alert.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                        <AlertDescription>
                          <div className="flex flex-col sm:flex-row items-start justify-between gap-2 pr-8">
                            <div className="flex-1">
                              <p className="mb-1">
                                <strong className={`text-sm sm:text-base ${style.text}`}>{alert.title}</strong>
                              </p>
                              <p className={`text-xs sm:text-sm ${style.textSecondary} mb-2`}>
                                {alert.description}
                              </p>
                              {alert.action && (
                                <Button 
                                  size="sm" 
                                  variant={alert.type === 'urgent' ? 'default' : 'outline'}
                                  className={`h-7 sm:h-8 text-xs sm:text-sm w-full sm:w-auto ${style.buttonClass}`}
                                  onClick={() => handleAlertAction(alert.id, alert.action!.type)}
                                >
                                  {alert.action.label}
                                </Button>
                              )}
                            </div>
                            <span className={`text-[10px] sm:text-xs ${style.timestamp} whitespace-nowrap self-end sm:self-start`}>
                              {timeAgo}
                            </span>
                          </div>
                        </AlertDescription>
                      </Alert>
                    );
                  })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">Quick Actions</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Manage your academic path</CardDescription>
        </CardHeader>
        <CardContent className="px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
            <Button 
              variant="outline" 
              className="justify-start h-auto py-3 sm:py-4 px-3 sm:px-4 hover:shadow-md transition-shadow"
              onClick={() => onNavigate('scenarios')}
            >
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-sm sm:text-base">Scenario Explorer</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">Test different paths</p>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="justify-start h-auto py-3 sm:py-4 px-3 sm:px-4 hover:shadow-md transition-shadow"
              onClick={() => onNavigate('prerequisites')}
            >
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-sm sm:text-base">Prerequisite Map</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">View course chains</p>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="justify-start h-auto py-3 sm:py-4 px-3 sm:px-4 hover:shadow-md transition-shadow"
              onClick={() => onNavigate('recommendations')}
            >
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-sm sm:text-base">AI Recommendations</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">Get course suggestions</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Semester Overview */}
      <Card>
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">Spring 2025 - Current Semester</CardTitle>
          <CardDescription className="text-xs sm:text-sm">15 credits • 4 courses</CardDescription>
        </CardHeader>
        <CardContent className="px-4 md:px-6">
          <div className="space-y-2 md:space-y-3">
            {currentSemesterCourses.map((course, index) => {
              const grades = ['A-', 'B+', 'A', 'A'];
              return (
                <div key={course.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1 w-full sm:w-auto mb-2 sm:mb-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm sm:text-base">{course.code}</p>
                      <Badge variant="secondary" className="text-xs">{course.category}</Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">{course.name}</p>
                  </div>
                  <div className="text-left sm:text-right w-full sm:w-auto flex justify-between sm:block">
                    <p className="text-xs sm:text-sm">{course.credits} credits</p>
                    <p className="text-xs sm:text-sm text-gray-600">Current: {grades[index] || 'A'}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="mt-6">
          <ScenarioPlanner profile={profile} onBack={() => {}} />
        </TabsContent>

        <TabsContent value="planner" className="mt-6">
          <SemesterPlanner major={profile.major} onBack={() => {}} />
        </TabsContent>

        <TabsContent value="scheduling" className="mt-6">
          <AdvisorScheduling profile={profile} onBack={() => {}} />
        </TabsContent>

        <TabsContent value="alerts" className="mt-6">
          <AlertCenter 
            onBack={() => {}} 
            initialAlerts={alerts}
            onAlertsChange={setAlerts}
          />
        </TabsContent>
      </Tabs>

      {/* Profile Settings Modal */}
      {showSettings && (
        <ProfileSettings
          profile={profile}
          onClose={() => setShowSettings(false)}
          onUpdate={onProfileUpdate}
        />
      )}

      {/* Scholarship Opportunities Modal */}
      {showScholarships && (
        <ScholarshipOpportunities
          profile={profile}
          onClose={() => setShowScholarships(false)}
        />
      )}
    </div>
  );
}
