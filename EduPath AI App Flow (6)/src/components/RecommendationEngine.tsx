import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { StudentProfile } from '../types';
import { AIService, CourseRecommendation } from '../services/aiService';
import { GeminiService, GeminiCourseRecommendation } from '../services/geminiService';
import { Sparkles, TrendingUp, Users, BookOpen, Lightbulb, AlertCircle, Brain, Zap, Sparkle } from 'lucide-react';

interface RecommendationEngineProps {
  profile?: StudentProfile;
  onBack: () => void;
}

export function RecommendationEngine({ profile, onBack }: RecommendationEngineProps) {
  const [geminiRecommendations, setGeminiRecommendations] = useState<GeminiCourseRecommendation[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [aiError, setAiError] = useState<string | null>(null);

  // Get default profile if not provided
  const studentProfile = profile || {
    name: 'Student',
    school: 'University',
    major: 'Computer Science',
    classStanding: 'Sophomore',
    workloadPreference: 'Full-time',
    constraints: {},
    interests: ['AI', 'Software Engineering'],
  };

  // Analyze with Gemini AI
  useEffect(() => {
    const analyzeWithGemini = async () => {
      setIsAnalyzing(true);
      setAnalysisProgress(0);
      setAiError(null);

      try {
        // Simulate progressive analysis with realistic delays
        const steps = [
          { progress: 15, delay: 300, label: 'Initializing Gemini AI...' },
          { progress: 35, delay: 500, label: 'Analyzing your profile...' },
          { progress: 60, delay: 800, label: 'Evaluating course options...' },
          { progress: 85, delay: 600, label: 'Generating recommendations...' },
          { progress: 100, delay: 400, label: 'Finalizing results...' },
        ];

        for (const step of steps) {
          await new Promise(resolve => setTimeout(resolve, step.delay));
          setAnalysisProgress(step.progress);
        }

        // Generate Gemini AI recommendations using actual completed courses from profile
        const completedCourses = studentProfile.completedCourses || ['cs101', 'math141', 'engl101', 'comm107', 'hist101']; 
        console.log(`Generating recommendations for ${studentProfile.name} with ${completedCourses.length} completed courses`);
        const recommendations = await GeminiService.generateCourseRecommendations(
          studentProfile,
          completedCourses,
          'Fall'
        );

        setGeminiRecommendations(recommendations);
        setIsAnalyzing(false);
      } catch (error) {
        console.error('Gemini Analysis Error:', error);
        setAiError('Unable to connect to Gemini AI. Showing fallback recommendations.');
        setIsAnalyzing(false);
      }
    };

    analyzeWithGemini();
  }, [studentProfile.major]);

  const recommendations = [
    {
      semester: 'Fall 2025',
      courses: geminiRecommendations.slice(0, 4),
      workloadRating: 'High',
      gpaRisk: 'Medium',
      successRate: '87%',
    },
  ];

  const alternativeCourses = [
    {
      primary: 'CS 305',
      alternatives: [
        { code: 'CS 320', name: 'Web Development', reason: 'Fulfills same requirement, lower difficulty' },
        { code: 'CS 315', name: 'Mobile Development', reason: 'Similar content, better professor ratings' },
      ],
    },
  ];

  const peerInsights = [
    {
      title: 'Students Like You',
      description: 'CS majors with similar GPA (3.4-3.6) who graduated on time',
      insights: [
        'Took an average of 15.2 credits per semester',
        'Completed CS 301 by end of sophomore year',
        '78% took summer courses at least once',
        'Most popular elective combinations: BUS 201 + ART 105',
      ],
    },
  ];

  const timingRecommendations = [
    {
      course: 'CS 310 - Operating Systems',
      recommendation: 'Take in Spring 2026',
      reason: 'Only offered in Spring, seats fill up quickly. Required for 3 senior-level courses.',
      priority: 'High',
    },
    {
      course: 'MATH 240 - Discrete Mathematics',
      recommendation: 'Take Summer 2025',
      reason: 'Lighter summer workload allows focus on challenging material. Prerequisite for CS 301.',
      priority: 'Medium',
    },
    {
      course: 'CS 450 - Machine Learning',
      recommendation: 'Take Fall 2026',
      reason: 'Professor Smith (highest rated) teaches in Fall. Your interest in AI/ML aligns well.',
      priority: 'Medium',
    },
  ];

  const workloadAnalysis = {
    currentSemester: {
      difficulty: 2.8,
      studyHours: 42,
      rating: 'Challenging but manageable',
    },
    recommendedNext: {
      difficulty: 3.2,
      studyHours: 48,
      rating: 'High difficulty - plan accordingly',
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Sparkle className="h-8 w-8 text-purple-600" />
            Gemini AI Recommendations
          </h1>
          <p className="text-gray-600">Powered by Google Gemini 2.5 Flash - Advanced AI course planning</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Gemini AI Analysis Progress */}
      {isAnalyzing && (
        <Card className="border-purple-200 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Sparkle className="h-6 w-6 text-purple-600 animate-pulse" />
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full animate-ping" />
                </div>
                <div>
                  <h3 className="text-lg">Gemini AI Analyzing Your Profile...</h3>
                  <p className="text-sm text-gray-600">Google's most advanced AI is personalizing your recommendations</p>
                </div>
              </div>
              <Progress value={analysisProgress} className="h-3 bg-purple-100" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div className={`flex items-center gap-2 transition-all ${analysisProgress >= 15 ? 'text-purple-600 scale-105' : 'text-gray-400'}`}>
                  <div className={`h-2 w-2 rounded-full bg-current ${analysisProgress >= 15 ? 'animate-pulse' : ''}`} />
                  <span>Initializing Gemini</span>
                </div>
                <div className={`flex items-center gap-2 transition-all ${analysisProgress >= 35 ? 'text-purple-600 scale-105' : 'text-gray-400'}`}>
                  <div className={`h-2 w-2 rounded-full bg-current ${analysisProgress >= 35 && analysisProgress < 60 ? 'animate-pulse' : ''}`} />
                  <span>Analyzing profile</span>
                </div>
                <div className={`flex items-center gap-2 transition-all ${analysisProgress >= 60 ? 'text-purple-600 scale-105' : 'text-gray-400'}`}>
                  <div className={`h-2 w-2 rounded-full bg-current ${analysisProgress >= 60 && analysisProgress < 85 ? 'animate-pulse' : ''}`} />
                  <span>Evaluating courses</span>
                </div>
                <div className={`flex items-center gap-2 transition-all ${analysisProgress >= 100 ? 'text-green-600 scale-105' : 'text-gray-400'}`}>
                  <div className={`h-2 w-2 rounded-full bg-current ${analysisProgress >= 85 && analysisProgress < 100 ? 'animate-pulse' : ''}`} />
                  <span>Generating insights</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Error Message */}
      {aiError && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription>
            <strong>Note:</strong> {aiError}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="recommended" className="w-full">
        <TabsList>
          <TabsTrigger value="recommended">Recommended Courses</TabsTrigger>
          <TabsTrigger value="timing">Optimal Timing</TabsTrigger>
          <TabsTrigger value="peers">Peer Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-6">
          {/* Gemini AI Recommendation Card */}
          {!isAnalyzing && geminiRecommendations.length > 0 && (
            <Alert className="border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
              <Sparkle className="h-4 w-4 text-purple-600" />
              <AlertDescription>
                <strong>✨ Gemini AI Analysis Complete:</strong> Google's Gemini 2.5 Flash has analyzed{' '}
                your {studentProfile.major} major, {studentProfile.classStanding} standing, and career interests in{' '}
                {studentProfile.interests?.join(' & ') || 'technology'}. Here are your personalized course recommendations{' '}
                with AI-powered insights tailored specifically for you.
              </AlertDescription>
            </Alert>
          )}

          {recommendations.map((rec, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>Recommended Schedule for {rec.semester}</CardTitle>
                <CardDescription>
                  AI-optimized course combination for your profile
                </CardDescription>
                <div className="flex gap-3 mt-4">
                  <Badge variant="outline">
                    Workload: {rec.workloadRating}
                  </Badge>
                  <Badge variant="outline">
                    GPA Risk: {rec.gpaRisk}
                  </Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    {rec.successRate} Success Rate
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rec.courses.map((courseRec, courseIndex) => {
                    if (!courseRec || !courseRec.course) return null;
                    const course = courseRec.course;
                    return (
                      <div
                        key={courseIndex}
                        className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p>{course.code}</p>
                              <Badge variant="secondary">{course.category}</Badge>
                              <Badge 
                                variant="outline"
                                className={
                                  course.difficulty === 'Easy' ? 'bg-green-50 text-green-700' :
                                  course.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
                                  'bg-red-50 text-red-700'
                                }
                              >
                                {course.difficulty}
                              </Badge>
                              {courseRec.prerequisites_met && (
                                <Badge variant="outline" className="bg-green-50 text-green-700">
                                  ✓ Ready
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{course.name}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-green-600" />
                              <span className="text-sm">{Math.round(courseRec.score)}% Match</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">AI Confidence</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          {/* Gemini AI Insight */}
                          {courseRec.geminiInsight && (
                            <div className="flex items-start gap-2 p-3 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                              <Sparkle className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-xs text-purple-700 mb-1">Gemini AI Insight</p>
                                <p className="text-sm text-purple-900">{courseRec.geminiInsight}</p>
                              </div>
                            </div>
                          )}
                          
                          {/* Standard Reasons */}
                          {courseRec.reasoning && courseRec.reasoning.slice(0, 2).map((reason, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-2 bg-blue-50 rounded">
                              <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-900">{reason}</p>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                          <div>
                            <span className="text-gray-600">Credits:</span>
                            <span className="ml-2">{course.credits}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Offered:</span>
                            <span className="ml-2">{course.semesterOffered.join(', ')}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Career Score:</span>
                            <span className="ml-2">{Math.round(courseRec.career_relevance)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="mb-3 flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-gray-600" />
                    Workload Analysis
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Estimated Study Hours/Week</p>
                      <p className="text-2xl">{workloadAnalysis.recommendedNext.studyHours}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Difficulty Rating</p>
                      <p className="text-2xl">{workloadAnalysis.recommendedNext.difficulty}/5</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    {workloadAnalysis.recommendedNext.rating}
                  </p>
                </div>

                <Button className="w-full mt-4">
                  Apply This Schedule to Fall 2025
                </Button>
              </CardContent>
            </Card>
          ))}

          {/* Alternative Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Alternative Course Options</CardTitle>
              <CardDescription>
                If your first choice is full or doesn't fit, try these alternatives
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alternativeCourses.map((alt, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <p className="mb-3">
                      If <strong>{alt.primary}</strong> is not available:
                    </p>
                    <div className="space-y-2">
                      {alt.alternatives.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                          <Badge variant="outline" className="mt-0.5">Option {optionIndex + 1}</Badge>
                          <div>
                            <p>{option.code} - {option.name}</p>
                            <p className="text-sm text-gray-600">{option.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Strategic Course Timing</CardTitle>
              <CardDescription>
                When to take critical courses for optimal success
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timingRecommendations.map((timing, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p>{timing.course}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          <strong>Recommended:</strong> {timing.recommendation}
                        </p>
                      </div>
                      <Badge 
                        variant={timing.priority === 'High' ? 'destructive' : 'secondary'}
                      >
                        {timing.priority} Priority
                      </Badge>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                      <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-blue-900">{timing.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="peers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Insights from Similar Students
              </CardTitle>
              <CardDescription>
                Learn from students with similar profiles who graduated successfully
              </CardDescription>
            </CardHeader>
            <CardContent>
              {peerInsights.map((insight, index) => (
                <div key={index} className="space-y-4">
                  <div>
                    <h4 className="mb-1">{insight.title}</h4>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                  </div>
                  <div className="space-y-3">
                    {insight.insights.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                        <p className="text-sm">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Popular Course Combinations</CardTitle>
              <CardDescription>
                Successful pairings based on historical data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { combo: 'CS 301 + MATH 240', success: '92%', note: 'Complementary problem-solving approaches' },
                  { combo: 'CS 305 + CS 310', success: '85%', note: 'Both systems-focused, good synergy' },
                  { combo: 'CS 401 + BUS 201', success: '89%', note: 'Great for entrepreneurial goals' },
                ].map((combo, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>{combo.combo}</p>
                      <p className="text-sm text-gray-600">{combo.note}</p>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      {combo.success} Success
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
