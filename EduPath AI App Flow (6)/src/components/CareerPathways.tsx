import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { CareerPathway } from '../types';
import { 
  Compass, 
  TrendingUp, 
  BookOpen, 
  Award, 
  Briefcase, 
  Users, 
  FlaskConical,
  CheckCircle,
  Calendar,
  Target
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CareerPathwaysProps {
  onBack: () => void;
}

export function CareerPathways({ onBack }: CareerPathwaysProps) {
  const [selectedPathway, setSelectedPathway] = useState<CareerPathway | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const pathways: CareerPathway[] = [
    {
      id: '1',
      title: 'Machine Learning Engineer',
      description: 'Build intelligent systems and AI applications that learn from data',
      careers: ['ML Engineer', 'AI Researcher', 'Data Scientist', 'Research Scientist'],
      recommendedCourses: [
        {
          id: 'cs450',
          code: 'CS 450',
          name: 'Machine Learning',
          credits: 3,
          prerequisites: ['cs310', 'math240'],
          difficulty: 'Hard',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Major'
        },
        {
          id: 'cs460',
          code: 'CS 460',
          name: 'Deep Learning',
          credits: 3,
          prerequisites: ['cs450'],
          difficulty: 'Hard',
          semesterOffered: ['Spring'],
          category: 'Major'
        },
        {
          id: 'math340',
          code: 'MATH 340',
          name: 'Probability & Statistics',
          credits: 3,
          prerequisites: ['math240'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Elective'
        },
        {
          id: 'cs485',
          code: 'CS 485',
          name: 'Natural Language Processing',
          credits: 3,
          prerequisites: ['cs450'],
          difficulty: 'Hard',
          semesterOffered: ['Fall'],
          category: 'Elective'
        }
      ],
      minors: ['Data Science', 'Mathematics', 'Statistics'],
      certificates: ['AI & Machine Learning Certificate'],
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Statistical Analysis', 'Neural Networks'],
      extracurriculars: {
        clubs: ['AI Club', 'Data Science Society', 'Kaggle Competition Team'],
        research: ['ML Research Lab', 'Computer Vision Lab', 'NLP Research Group'],
        internships: ['Tech companies (FAANG)', 'AI startups', 'Research institutions']
      }
    },
    {
      id: '2',
      title: 'Software Engineer',
      description: 'Design and build scalable software applications and systems',
      careers: ['Full-Stack Developer', 'Backend Engineer', 'Frontend Developer', 'DevOps Engineer'],
      recommendedCourses: [
        {
          id: 'cs320',
          code: 'CS 320',
          name: 'Software Engineering',
          credits: 3,
          prerequisites: ['cs310'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Major'
        },
        {
          id: 'cs330',
          code: 'CS 330',
          name: 'Database Systems',
          credits: 3,
          prerequisites: ['cs310'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Major'
        },
        {
          id: 'cs420',
          code: 'CS 420',
          name: 'Web Development',
          credits: 3,
          prerequisites: ['cs320'],
          difficulty: 'Easy',
          semesterOffered: ['Fall', 'Spring', 'Summer'],
          category: 'Elective'
        },
        {
          id: 'cs430',
          code: 'CS 430',
          name: 'Cloud Computing',
          credits: 3,
          prerequisites: ['cs320'],
          difficulty: 'Medium',
          semesterOffered: ['Spring'],
          category: 'Elective'
        }
      ],
      minors: ['Business', 'Design', 'Information Systems'],
      certificates: ['Full-Stack Development Certificate'],
      skills: ['JavaScript', 'React', 'Node.js', 'Docker', 'AWS', 'Git'],
      extracurriculars: {
        clubs: ['Coding Club', 'Hackathon Team', 'Open Source Society'],
        research: ['Software Engineering Lab', 'HCI Research'],
        internships: ['Tech companies', 'Startups', 'Fortune 500 companies']
      }
    },
    {
      id: '3',
      title: 'Cybersecurity Specialist',
      description: 'Protect systems and networks from digital attacks and threats',
      careers: ['Security Analyst', 'Penetration Tester', 'Security Engineer', 'SOC Analyst'],
      recommendedCourses: [
        {
          id: 'cs370',
          code: 'CS 370',
          name: 'Computer Security',
          credits: 3,
          prerequisites: ['cs310'],
          difficulty: 'Hard',
          semesterOffered: ['Fall'],
          category: 'Major'
        },
        {
          id: 'cs371',
          code: 'CS 371',
          name: 'Cryptography',
          credits: 3,
          prerequisites: ['cs370'],
          difficulty: 'Hard',
          semesterOffered: ['Spring'],
          category: 'Elective'
        },
        {
          id: 'cs372',
          code: 'CS 372',
          name: 'Network Security',
          credits: 3,
          prerequisites: ['cs370'],
          difficulty: 'Medium',
          semesterOffered: ['Spring'],
          category: 'Elective'
        },
        {
          id: 'cs373',
          code: 'CS 373',
          name: 'Ethical Hacking',
          credits: 3,
          prerequisites: ['cs370'],
          difficulty: 'Hard',
          semesterOffered: ['Fall'],
          category: 'Elective'
        }
      ],
      minors: ['Information Assurance', 'Mathematics'],
      certificates: ['Cybersecurity Certificate', 'Ethical Hacking Certificate'],
      skills: ['Network Security', 'Penetration Testing', 'Linux', 'Python', 'Wireshark'],
      extracurriculars: {
        clubs: ['Cybersecurity Club', 'CTF Competition Team', 'DefCon Group'],
        research: ['Security Research Lab', 'Network Security Lab'],
        internships: ['Defense contractors', 'Financial institutions', 'Security firms']
      }
    },
    {
      id: '4',
      title: 'Data Analyst',
      description: 'Extract insights from data to drive business decisions',
      careers: ['Data Analyst', 'Business Intelligence Analyst', 'Analytics Consultant'],
      recommendedCourses: [
        {
          id: 'cs340',
          code: 'CS 340',
          name: 'Data Mining',
          credits: 3,
          prerequisites: ['cs310'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Major'
        },
        {
          id: 'cs330',
          code: 'CS 330',
          name: 'Database Systems',
          credits: 3,
          prerequisites: ['cs310'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Major'
        },
        {
          id: 'stat320',
          code: 'STAT 320',
          name: 'Applied Statistics',
          credits: 3,
          prerequisites: ['math240'],
          difficulty: 'Medium',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Elective'
        },
        {
          id: 'cs345',
          code: 'CS 345',
          name: 'Data Visualization',
          credits: 3,
          prerequisites: ['cs340'],
          difficulty: 'Easy',
          semesterOffered: ['Spring'],
          category: 'Elective'
        }
      ],
      minors: ['Business Analytics', 'Statistics', 'Economics'],
      certificates: ['Data Analytics Certificate'],
      skills: ['SQL', 'Python', 'R', 'Tableau', 'Excel', 'Statistical Analysis'],
      extracurriculars: {
        clubs: ['Data Science Society', 'Business Analytics Club'],
        research: ['Data Science Lab', 'Business Analytics Research'],
        internships: ['Consulting firms', 'Tech companies', 'Financial services']
      }
    },
    {
      id: '5',
      title: 'Game Developer',
      description: 'Create engaging interactive entertainment experiences',
      careers: ['Game Developer', 'Game Designer', 'Graphics Programmer', 'Engine Developer'],
      recommendedCourses: [
        {
          id: 'cs380',
          code: 'CS 380',
          name: 'Computer Graphics',
          credits: 3,
          prerequisites: ['cs310', 'math240'],
          difficulty: 'Hard',
          semesterOffered: ['Spring'],
          category: 'Major'
        },
        {
          id: 'cs381',
          code: 'CS 381',
          name: 'Game Development',
          credits: 3,
          prerequisites: ['cs380'],
          difficulty: 'Medium',
          semesterOffered: ['Fall'],
          category: 'Elective'
        },
        {
          id: 'cs382',
          code: 'CS 382',
          name: '3D Modeling & Animation',
          credits: 3,
          prerequisites: ['cs380'],
          difficulty: 'Medium',
          semesterOffered: ['Spring'],
          category: 'Elective'
        },
        {
          id: 'cs450',
          code: 'CS 450',
          name: 'Machine Learning',
          credits: 3,
          prerequisites: ['cs310', 'math240'],
          difficulty: 'Hard',
          semesterOffered: ['Fall', 'Spring'],
          category: 'Elective'
        }
      ],
      minors: ['Digital Arts', 'Animation', 'Design'],
      certificates: ['Game Development Certificate'],
      skills: ['Unity', 'Unreal Engine', 'C++', 'C#', 'OpenGL', 'Physics Simulation'],
      extracurriculars: {
        clubs: ['Game Development Club', 'Computer Graphics Society'],
        research: ['Graphics Lab', 'VR/AR Research Lab'],
        internships: ['Game studios', 'Graphics companies', 'VR/AR startups']
      }
    }
  ];

  const handleViewDetails = (pathway: CareerPathway) => {
    setSelectedPathway(pathway);
  };

  const handleAddToPlann = () => {
    setShowConfirmDialog(true);
  };

  const confirmAddPathway = () => {
    toast.success(`${selectedPathway?.title} pathway added to your plan!`);
    setShowConfirmDialog(false);
    setSelectedPathway(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Compass className="h-8 w-8 text-blue-600" />
            Career Pathways
          </h1>
          <p className="text-gray-600">Explore career-aligned academic paths for your future</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      <Alert className="border-blue-200 bg-blue-50">
        <Target className="h-4 w-4 text-blue-600" />
        <AlertDescription>
          <strong>Discover Your Path:</strong> Select a career goal to see recommended courses, 
          minors, and extracurriculars that will help you succeed in that field.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pathways.map((pathway) => (
          <Card 
            key={pathway.id} 
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleViewDetails(pathway)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-3">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <Badge variant="secondary">{pathway.careers.length} careers</Badge>
              </div>
              <CardTitle className="text-lg">{pathway.title}</CardTitle>
              <CardDescription>{pathway.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Top Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {pathway.skills.slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {pathway.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{pathway.skills.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="default" className="w-full" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pathway Detail Dialog */}
      <Dialog open={!!selectedPathway} onOpenChange={() => setSelectedPathway(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Briefcase className="h-6 w-6 text-blue-600" />
              {selectedPathway?.title}
            </DialogTitle>
            <DialogDescription>{selectedPathway?.description}</DialogDescription>
          </DialogHeader>

          {selectedPathway && (
            <div className="space-y-6 mt-4">
              {/* Careers */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Career Options
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPathway.careers.map((career, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {career}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Recommended Courses */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Recommended Courses
                </h3>
                <div className="space-y-2">
                  {selectedPathway.recommendedCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{course.code} - {course.name}</p>
                        <p className="text-sm text-gray-600">
                          {course.credits} credits • {course.difficulty} • {course.semesterOffered.join(', ')}
                        </p>
                      </div>
                      <Badge variant={course.category === 'Major' ? 'default' : 'outline'}>
                        {course.category}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Minors & Certificates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="flex items-center gap-2 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    Recommended Minors
                  </h3>
                  <ul className="space-y-2">
                    {selectedPathway.minors?.map((minor, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        {minor}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    Certificates
                  </h3>
                  <ul className="space-y-2">
                    {selectedPathway.certificates?.map((cert, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <Target className="h-5 w-5 text-blue-600" />
                  Key Skills to Develop
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedPathway.skills.map((skill, index) => (
                    <Badge key={index} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Extracurriculars */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  Extracurricular Opportunities
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {selectedPathway.extracurriculars.clubs && (
                    <div>
                      <p className="text-sm mb-2">Clubs</p>
                      <ul className="space-y-1">
                        {selectedPathway.extracurriculars.clubs.map((club, index) => (
                          <li key={index} className="text-sm text-gray-600">• {club}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedPathway.extracurriculars.research && (
                    <div>
                      <p className="text-sm mb-2">Research</p>
                      <ul className="space-y-1">
                        {selectedPathway.extracurriculars.research.map((research, index) => (
                          <li key={index} className="text-sm text-gray-600">• {research}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedPathway.extracurriculars.internships && (
                    <div>
                      <p className="text-sm mb-2">Internships</p>
                      <ul className="space-y-1">
                        {selectedPathway.extracurriculars.internships.map((internship, index) => (
                          <li key={index} className="text-sm text-gray-600">• {internship}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Impact Alert */}
              <Alert className="border-orange-200 bg-orange-50">
                <Calendar className="h-4 w-4 text-orange-600" />
                <AlertDescription>
                  <strong>Timeline Impact:</strong> Adding this pathway will add approximately 
                  1 semester to your graduation date due to additional required courses.
                </AlertDescription>
              </Alert>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button onClick={handleAddToPlann} className="flex-1">
                  Add Pathway to My Plan
                </Button>
                <Button variant="outline" onClick={() => setSelectedPathway(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add {selectedPathway?.title} to Your Plan?</DialogTitle>
            <DialogDescription>
              This will integrate recommended courses into your academic roadmap.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Alert>
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription>
                <strong>What will be added:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>• {selectedPathway?.recommendedCourses.length} recommended courses</li>
                  <li>• Career-aligned elective suggestions</li>
                  <li>• Extracurricular activity recommendations</li>
                  <li>• Updated graduation timeline</li>
                </ul>
              </AlertDescription>
            </Alert>
            <div className="flex gap-3">
              <Button onClick={confirmAddPathway} className="flex-1">
                Confirm & Add
              </Button>
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
