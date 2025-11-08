import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DegreeRequirements } from '../types';
import { CheckCircle, Circle, BookOpen, Award, Target, ArrowLeft } from 'lucide-react';

interface DegreeAuditProps {
  requirements: DegreeRequirements;
  onBack: () => void;
}

export function DegreeAudit({ requirements, onBack }: DegreeAuditProps) {
  const majorProgress = {
    completed: 24,
    total: requirements.majorCredits,
    courses: [
      { code: 'CS 101', name: 'Intro to Programming', credits: 4, status: 'completed' },
      { code: 'CS 201', name: 'Data Structures', credits: 4, status: 'completed' },
      { code: 'CS 202', name: 'Computer Architecture', credits: 4, status: 'in-progress' },
      { code: 'MATH 141', name: 'Calculus I', credits: 4, status: 'completed' },
      { code: 'MATH 142', name: 'Calculus II', credits: 4, status: 'in-progress' },
      { code: 'MATH 240', name: 'Discrete Mathematics', credits: 3, status: 'planned' },
      { code: 'CS 301', name: 'Algorithms', credits: 4, status: 'planned' },
      { code: 'CS 305', name: 'Database Systems', credits: 3, status: 'planned' },
      { code: 'CS 310', name: 'Operating Systems', credits: 4, status: 'planned' },
      { code: 'CS 401', name: 'Software Engineering', credits: 3, status: 'planned' },
      { code: 'CS 450', name: 'Machine Learning', credits: 4, status: 'planned' },
    ],
  };

  const geProgress = {
    completed: 18,
    total: requirements.geCredits,
    categories: [
      { name: 'English Composition', required: 6, completed: 6, status: 'completed' },
      { name: 'Math & Sciences', required: 12, completed: 8, status: 'in-progress' },
      { name: 'Social Sciences', required: 9, completed: 6, status: 'in-progress' },
      { name: 'Arts & Humanities', required: 9, completed: 0, status: 'not-started' },
      { name: 'Diversity', required: 3, completed: 0, status: 'not-started' },
    ],
  };

  const electiveProgress = {
    completed: 6,
    total: requirements.electiveCredits,
  };

  const totalCompleted = majorProgress.completed + geProgress.completed + electiveProgress.completed;
  const overallProgress = (totalCompleted / requirements.totalCredits) * 100;

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (status === 'in-progress') return <div className="h-5 w-5 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />;
    return <Circle className="h-5 w-5 text-gray-400" />;
  };

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'text-green-600';
    if (status === 'in-progress') return 'text-blue-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Degree Audit</h1>
          <p className="text-gray-600">Track your progress toward graduation</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Overall Progress */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-6 w-6 text-blue-600" />
            Overall Degree Progress
          </CardTitle>
          <CardDescription>
            {totalCompleted} of {requirements.totalCredits} credits completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={overallProgress} className="h-4" />
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl">{totalCompleted}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl">15</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Remaining</p>
              <p className="text-2xl">{requirements.totalCredits - totalCompleted - 15}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown */}
      <Tabs defaultValue="major" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="major">Major Requirements</TabsTrigger>
          <TabsTrigger value="ge">General Education</TabsTrigger>
          <TabsTrigger value="electives">Electives</TabsTrigger>
        </TabsList>

        <TabsContent value="major" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Computer Science Major</CardTitle>
                  <CardDescription>
                    {majorProgress.completed} of {majorProgress.total} credits completed
                  </CardDescription>
                </div>
                <Badge variant="secondary">
                  {((majorProgress.completed / majorProgress.total) * 100).toFixed(0)}%
                </Badge>
              </div>
              <Progress value={(majorProgress.completed / majorProgress.total) * 100} className="mt-4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {majorProgress.courses.map((course) => (
                  <div
                    key={course.code}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(course.status)}
                      <div>
                        <p className={getStatusColor(course.status)}>{course.code}</p>
                        <p className="text-sm text-gray-600">{course.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">{course.credits} credits</p>
                      <Badge variant="outline" className="mt-1">
                        {course.status === 'completed' ? 'Complete' : 
                         course.status === 'in-progress' ? 'Enrolled' : 'Planned'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ge" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>General Education Requirements</CardTitle>
                  <CardDescription>
                    {geProgress.completed} of {geProgress.total} credits completed
                  </CardDescription>
                </div>
                <Badge variant="secondary">
                  {((geProgress.completed / geProgress.total) * 100).toFixed(0)}%
                </Badge>
              </div>
              <Progress value={(geProgress.completed / geProgress.total) * 100} className="mt-4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {geProgress.categories.map((category) => {
                  const progress = (category.completed / category.required) * 100;
                  return (
                    <div key={category.name} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(category.status)}
                          <div>
                            <p>{category.name}</p>
                            <p className="text-sm text-gray-600">
                              {category.completed} of {category.required} credits
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {category.status === 'completed' ? 'Complete' :
                           category.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                        </Badge>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="electives" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Free Electives</CardTitle>
                  <CardDescription>
                    {electiveProgress.completed} of {electiveProgress.total} credits completed
                  </CardDescription>
                </div>
                <Badge variant="secondary">
                  {((electiveProgress.completed / electiveProgress.total) * 100).toFixed(0)}%
                </Badge>
              </div>
              <Progress value={(electiveProgress.completed / electiveProgress.total) * 100} className="mt-4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-green-600">PSYCH 101</p>
                      <p className="text-sm text-gray-600">Introduction to Psychology</p>
                    </div>
                  </div>
                  <p className="text-sm">3 credits</p>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-green-600">ART 105</p>
                      <p className="text-sm text-gray-600">Digital Art Fundamentals</p>
                    </div>
                  </div>
                  <p className="text-sm">3 credits</p>
                </div>
                <div className="p-8 border-2 border-dashed rounded-lg text-center">
                  <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">9 credits remaining</p>
                  <p className="text-sm text-gray-500">Choose courses that interest you!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Milestones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-purple-600" />
            Degree Milestones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Complete 30 credits', status: 'completed', credits: '32/30' },
              { name: 'Declare major', status: 'completed', credits: '✓' },
              { name: 'Complete 60 credits (Junior standing)', status: 'in-progress', credits: '47/60' },
              { name: 'Complete core major courses', status: 'in-progress', credits: '6/10' },
              { name: 'Complete 90 credits (Senior standing)', status: 'not-started', credits: '0/90' },
              { name: 'Apply for graduation', status: 'not-started', credits: '–' },
            ].map((milestone, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  {milestone.status === 'completed' ? (
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                  ) : milestone.status === 'in-progress' ? (
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
                    </div>
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <Circle className="h-5 w-5 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className={milestone.status === 'completed' ? 'text-green-600' : ''}>{milestone.name}</p>
                </div>
                <p className="text-sm text-gray-600">{milestone.credits}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
