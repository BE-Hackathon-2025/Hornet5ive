import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getCoursesByMajor } from '../data/mockData';
import { Network, AlertTriangle, CheckCircle, Circle, ArrowLeft } from 'lucide-react';

interface PrerequisiteMapProps {
  major: string;
  onBack: () => void;
}

export function PrerequisiteMap({ major, onBack }: PrerequisiteMapProps) {
  const coursesForMajor = getCoursesByMajor(major);
  const courses = coursesForMajor.filter(c => c.category === 'Major').slice(0, 11);

  const getCourseStatus = (courseId: string) => {
    const completedCourses = ['cs101', 'math141'];
    const enrolledCourses = ['cs201', 'math142'];
    
    if (completedCourses.includes(courseId)) return 'completed';
    if (enrolledCourses.includes(courseId)) return 'enrolled';
    return 'planned';
  };

  const canTakeCourse = (course: any) => {
    if (course.prerequisites.length === 0) return true;
    return course.prerequisites.every((prereq: string) => getCourseStatus(prereq) === 'completed');
  };

  const layers = [
    {
      name: 'Foundation',
      courses: courses.filter(c => c.prerequisites.length === 0),
    },
    {
      name: 'Intermediate',
      courses: courses.filter(c => c.prerequisites.length === 1),
    },
    {
      name: 'Advanced',
      courses: courses.filter(c => c.prerequisites.length >= 2),
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 border-green-500 text-green-800';
      case 'enrolled': return 'bg-blue-100 border-blue-500 text-blue-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'enrolled': return <div className="h-4 w-4 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />;
      default: return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Network className="h-8 w-8 text-blue-600" />
            Course Prerequisite Map
          </h1>
          <p className="text-gray-600">Visualize course dependencies and plan your path</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full border-2 border-blue-600 border-t-transparent" />
              <span className="text-sm">Currently Enrolled</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="h-5 w-5 text-gray-400" />
              <span className="text-sm">Planned</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="destructive" className="h-5">Critical</Badge>
              <span className="text-sm">Bottleneck Course</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prerequisite Flow */}
      <div className="space-y-8">
        {layers.map((layer, layerIndex) => (
          <Card key={layer.name}>
            <CardHeader>
              <CardTitle className="text-lg">{layer.name} Level</CardTitle>
              <CardDescription>
                {layerIndex === 0 && 'No prerequisites required - start here!'}
                {layerIndex === 1 && 'Requires foundation courses as prerequisites'}
                {layerIndex === 2 && 'Requires multiple prerequisite courses'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {layer.courses.map((course) => {
                  const status = getCourseStatus(course.id);
                  const canTake = canTakeCourse(course);
                  const prereqCourses = course.prerequisites.map(prereqId => 
                    courses.find(c => c.id === prereqId)
                  ).filter(Boolean);

                  return (
                    <div
                      key={course.id}
                      className={`p-4 border-2 rounded-lg ${getStatusColor(status)} ${
                        !canTake && status === 'planned' ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(status)}
                          <p>{course.code}</p>
                        </div>
                        {course.isBottleneck && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Critical
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm mb-3">{course.name}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Credits:</span>
                          <span>{course.credits}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Difficulty:</span>
                          <Badge 
                            variant="outline" 
                            className={
                              course.difficulty === 'Easy' ? 'bg-green-50' :
                              course.difficulty === 'Medium' ? 'bg-yellow-50' : 'bg-red-50'
                            }
                          >
                            {course.difficulty}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Offered:</span>
                          <span>{course.semesterOffered.join(', ')}</span>
                        </div>

                        {course.prerequisites.length > 0 && (
                          <div className="pt-2 border-t mt-2">
                            <p className="text-xs text-gray-600 mb-1">Prerequisites:</p>
                            <div className="space-y-1">
                              {prereqCourses.map((prereq: any) => {
                                const prereqStatus = getCourseStatus(prereq.id);
                                return (
                                  <div 
                                    key={prereq.id}
                                    className="flex items-center gap-2 text-xs"
                                  >
                                    {getStatusIcon(prereqStatus)}
                                    <span>{prereq.code}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {!canTake && status === 'planned' && (
                          <div className="pt-2 mt-2 border-t">
                            <div className="flex items-center gap-2 text-xs text-orange-600">
                              <AlertTriangle className="h-3 w-3" />
                              <span>Complete prerequisites first</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Critical Path Warning */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            Critical Path Courses
          </CardTitle>
          <CardDescription>
            These bottleneck courses should be prioritized
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {courses.filter(c => c.isBottleneck).map((course) => (
              <div key={course.id} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                <div>
                  <p>{course.code} - {course.name}</p>
                  <p className="text-sm text-gray-600">
                    {course.semesterOffered.length === 1 
                      ? `Only offered in ${course.semesterOffered[0]}`
                      : 'High-demand course - register early'}
                  </p>
                </div>
                <Badge variant="destructive">Critical</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
