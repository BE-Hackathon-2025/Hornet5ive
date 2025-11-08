import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Semester, ScheduledCourse } from '../types';
import { getCoursesByMajor } from '../data/mockData';
import { Plus, Trash2, AlertCircle, CheckCircle, Calendar, ArrowLeft } from 'lucide-react';

interface SemesterPlannerProps {
  major: string;
  onBack: () => void;
}

export function SemesterPlanner({ major, onBack }: SemesterPlannerProps) {
  const coursesForMajor = getCoursesByMajor(major);
  
  const getInitialSemesters = (courses: any[]) => [
    {
      id: 'fall2024',
      term: 'Fall',
      year: 2024,
      credits: 14,
      courses: [
        { ...courses[0], semester: 'Fall 2024', status: 'completed', grade: 'A' },
        { ...courses[8], semester: 'Fall 2024', status: 'completed', grade: 'B+' },
        { ...courses[11], semester: 'Fall 2024', status: 'completed', grade: 'A' },
        { ...courses[15], semester: 'Fall 2024', status: 'completed', grade: 'A-' },
      ],
    },
    {
      id: 'spring2025',
      term: 'Spring',
      year: 2025,
      credits: 15,
      courses: [
        { ...courses[1], semester: 'Spring 2025', status: 'enrolled' },
        { ...courses[9], semester: 'Spring 2025', status: 'enrolled' },
        { ...courses[12], semester: 'Spring 2025', status: 'enrolled' },
        { ...courses[16], semester: 'Spring 2025', status: 'enrolled' },
      ],
    },
    {
      id: 'fall2025',
      term: 'Fall',
      year: 2025,
      credits: 15,
      courses: [
        { ...courses[2], semester: 'Fall 2025', status: 'planned' },
        { ...courses[10], semester: 'Fall 2025', status: 'planned' },
        { ...courses[4], semester: 'Fall 2025', status: 'planned' },
        { ...courses[13], semester: 'Fall 2025', status: 'planned' },
      ],
    },
    {
      id: 'spring2026',
      term: 'Spring',
      year: 2026,
      credits: 14,
      courses: [
        { ...courses[3], semester: 'Spring 2026', status: 'planned' },
        { ...courses[5], semester: 'Spring 2026', status: 'planned' },
        { ...courses[14], semester: 'Spring 2026', status: 'planned' },
        { ...courses[17], semester: 'Spring 2026', status: 'planned' },
      ],
    },
  ];
  
  const [semesters, setSemesters] = useState<Semester[]>(getInitialSemesters(coursesForMajor));

  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [impactMessage, setImpactMessage] = useState<string | null>(null);

  // Update semesters when major changes
  useEffect(() => {
    setSemesters(getInitialSemesters(coursesForMajor));
  }, [major]);

  const removeCourse = (semesterId: string, courseId: string) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        const updatedCourses = sem.courses.filter(c => c.id !== courseId);
        const newCredits = updatedCourses.reduce((sum, c) => sum + c.credits, 0);
        return { ...sem, courses: updatedCourses, credits: newCredits };
      }
      return sem;
    }));
    setImpactMessage("Removing this course delays graduation by 1 semester. New graduation: Fall 2027");
  };

  const addCourse = (semesterId: string) => {
    if (!selectedCourse) return;
    
    const course = coursesForMajor.find(c => c.id === selectedCourse);
    if (!course) return;

    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        const newCourse: ScheduledCourse = {
          ...course,
          semester: `${sem.term} ${sem.year}`,
          status: 'planned',
        };
        return {
          ...sem,
          courses: [...sem.courses, newCourse],
          credits: sem.credits + course.credits,
        };
      }
      return sem;
    }));
    setSelectedCourse('');
  };

  const getCreditWarning = (credits: number) => {
    if (credits > 18) return { type: 'error', message: 'Exceeds maximum credit limit' };
    if (credits < 12) return { type: 'warning', message: 'Below full-time status' };
    return null;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Semester-by-Semester Plan</h1>
          <p className="text-gray-600">Plan your path to graduation</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {impactMessage && (
        <Alert className="border-blue-200 bg-blue-50">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription>
            <strong>Impact Preview:</strong> {impactMessage}
            <Button 
              variant="link" 
              className="p-0 h-auto ml-2"
              onClick={() => setImpactMessage(null)}
            >
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {semesters.map((semester, index) => {
          const warning = getCreditWarning(semester.credits);
          const isCompleted = semester.courses.every(c => c.status === 'completed');
          const isCurrent = semester.courses.some(c => c.status === 'enrolled');

          return (
            <Card key={semester.id} className={isCurrent ? 'border-blue-500' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {semester.term} {semester.year}
                      {isCompleted && <CheckCircle className="h-5 w-5 text-green-600" />}
                      {isCurrent && <Badge>Current</Badge>}
                    </CardTitle>
                    <CardDescription>
                      {semester.credits} credits • {semester.courses.length} courses
                    </CardDescription>
                  </div>
                </div>
                {warning && (
                  <Alert className={`mt-2 ${warning.type === 'error' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'}`}>
                    <AlertCircle className={`h-4 w-4 ${warning.type === 'error' ? 'text-red-600' : 'text-yellow-600'}`} />
                    <AlertDescription>{warning.message}</AlertDescription>
                  </Alert>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {semester.courses.map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between p-3 border rounded-lg bg-white hover:bg-gray-50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p>{course.code}</p>
                          <Badge variant="outline" className={getDifficultyColor(course.difficulty)}>
                            {course.difficulty}
                          </Badge>
                          {course.isBottleneck && (
                            <Badge variant="destructive">Critical</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{course.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{course.credits} credits</span>
                          {course.grade && (
                            <span className="text-xs text-gray-500">Grade: {course.grade}</span>
                          )}
                        </div>
                      </div>
                      {course.status === 'planned' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeCourse(semester.id, course.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  ))}

                  {semester.courses.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No courses planned</p>
                  )}

                  {!isCompleted && !isCurrent && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Course
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Course to {semester.term} {semester.year}</DialogTitle>
                          <DialogDescription>
                            Select a course to add to this semester
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                            <SelectContent>
                              {coursesForMajor
                                .filter(c => !semester.courses.some(sc => sc.id === c.id))
                                .map((course) => (
                                  <SelectItem key={course.id} value={course.id}>
                                    {course.code} - {course.name} ({course.credits} credits)
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                          <Button 
                            onClick={() => addCourse(semester.id)}
                            disabled={!selectedCourse}
                            className="w-full"
                          >
                            Add Course
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Graduation Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Current Path</p>
              <p className="text-2xl">Spring 2027</p>
            </div>
            <div>
              <p className="text-gray-600">Total Credits Planned</p>
              <p className="text-2xl">{semesters.reduce((sum, s) => sum + s.credits, 0)}</p>
            </div>
            <div>
              <p className="text-gray-600">Semesters Remaining</p>
              <p className="text-2xl">{semesters.filter(s => s.courses.some(c => c.status === 'planned')).length}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
