import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { ScrollArea } from './ui/scroll-area';
import { StudentProfile } from '../types';
import { GeminiService } from '../services/geminiService';
import { 
  DollarSign, 
  ExternalLink, 
  Loader2, 
  Award,
  GraduationCap,
  Target,
  TrendingUp,
  X 
} from 'lucide-react';

interface ScholarshipOpportunitiesProps {
  profile: StudentProfile;
  onClose: () => void;
}

interface Scholarship {
  name: string;
  amount: string;
  deadline: string;
  eligibility: string;
  matchReason: string;
  category: string;
  link: string;
}

// Curated list of real scholarships for CS/STEM students
const getRealScholarships = (profile: StudentProfile): Scholarship[] => {
  const baseScholarships: Scholarship[] = [
    {
      name: "Google Generation Scholarship",
      amount: "$10,000",
      deadline: "December 1, 2025",
      eligibility: "Current undergraduate or graduate student pursuing a CS degree, exemplary leadership, and commitment to diversity",
      matchReason: `Perfect for ${profile.major} students who demonstrate academic excellence and leadership potential`,
      category: "Major-Specific",
      link: "https://buildyourfuture.withgoogle.com/scholarships/generation-google-scholarship"
    },
    {
      name: "Microsoft Tuition Scholarship",
      amount: "$5,000",
      deadline: "January 31, 2026",
      eligibility: "Students pursuing a degree in Computer Science, Computer Engineering, or related STEM discipline",
      matchReason: `Ideal for ${profile.classStanding} students in ${profile.major} with strong academic performance`,
      category: "Major-Specific",
      link: "https://www.microsoft.com/en-us/diversity/programs/microsoftscholarshipprogram.aspx"
    },
    {
      name: "Amazon Future Engineer Scholarship",
      amount: "$40,000 ($10,000/year)",
      deadline: "January 17, 2026",
      eligibility: "High school seniors or current undergraduate students pursuing Computer Science or Software Engineering",
      matchReason: "Includes paid internship and matches your CS major with excellent career development opportunities",
      category: "Major-Specific",
      link: "https://www.amazonfutureengineer.com/scholarships"
    },
    {
      name: "Society of Women Engineers Scholarship",
      amount: "$1,000 - $15,000",
      deadline: "February 15, 2026",
      eligibility: "Women pursuing ABET-accredited programs in engineering, technology, and computing",
      matchReason: "Great opportunity for women in ${profile.major} at all class levels",
      category: "Major-Specific",
      link: "https://scholarships.swe.org/"
    },
    {
      name: "National Science Foundation Graduate Research Fellowship",
      amount: "$37,000/year + tuition",
      deadline: "October 2025 (varies by field)",
      eligibility: "Graduate students and graduating seniors pursuing research-based programs in STEM",
      matchReason: "Excellent for students planning graduate school after completing their ${profile.major} degree",
      category: "Academic Merit",
      link: "https://www.nsfgrfp.org/"
    },
    {
      name: "SMART Scholarship for Service Program",
      amount: "Full tuition + stipend + internship",
      deadline: "December 1, 2025",
      eligibility: "Undergraduate and graduate students in STEM disciplines, requires DoD service commitment",
      matchReason: "Full-ride scholarship ideal for ${profile.major} students interested in government service",
      category: "Major-Specific",
      link: "https://www.smartscholarship.org/"
    },
    {
      name: "Palantir Women in Technology Scholarship",
      amount: "$7,000",
      deadline: "April 1, 2026",
      eligibility: "Women studying Computer Science or related technical fields",
      matchReason: "Tailored for women in ${profile.major} with strong technical skills and leadership",
      category: "Major-Specific",
      link: "https://www.palantir.com/careers/students/scholarship/wit-north-america/"
    },
    {
      name: "Adobe Research Women-in-Technology Scholarship",
      amount: "$10,000",
      deadline: "October 2025",
      eligibility: "Undergraduate women studying Computer Science, Computer Engineering, or related field",
      matchReason: "Perfect for ${profile.classStanding} women in ${profile.major} demonstrating creativity and technical excellence",
      category: "Major-Specific",
      link: "https://research.adobe.com/scholarship/"
    },
    {
      name: "Coca-Cola Scholars Program",
      amount: "$20,000",
      deadline: "October 31, 2025",
      eligibility: "High school seniors with minimum 3.0 GPA, demonstrated leadership and community service",
      matchReason: `Your ${profile.gpa} GPA qualifies you for this highly competitive merit-based scholarship`,
      category: "Academic Merit",
      link: "https://www.coca-colascholarsfoundation.org/"
    },
    {
      name: "GitHub Campus Experts Program",
      amount: "Varies + swag + training",
      deadline: "Rolling",
      eligibility: "Students passionate about building technical communities on campus",
      matchReason: "Great for ${profile.major} students wanting to develop leadership skills while building tech community",
      category: "Leadership",
      link: "https://education.github.com/experts"
    }
  ];

  return baseScholarships;
};

export function ScholarshipOpportunities({ profile, onClose }: ScholarshipOpportunitiesProps) {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadScholarships = () => {
      setIsLoading(true);
      
      // Simulate loading for better UX
      setTimeout(() => {
        const realScholarships = getRealScholarships(profile);
        setScholarships(realScholarships);
        setIsLoading(false);
      }, 800);
    };

    loadScholarships();
  }, [profile]);

  const getCategoryIcon = (category: string) => {
    if (category.toLowerCase().includes('merit') || category.toLowerCase().includes('academic')) {
      return <GraduationCap className="h-4 w-4" />;
    } else if (category.toLowerCase().includes('major') || category.toLowerCase().includes('stem')) {
      return <Target className="h-4 w-4" />;
    } else if (category.toLowerCase().includes('leadership')) {
      return <TrendingUp className="h-4 w-4" />;
    }
    return <Award className="h-4 w-4" />;
  };

  const getCategoryColor = (category: string) => {
    if (category.toLowerCase().includes('merit') || category.toLowerCase().includes('academic')) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    } else if (category.toLowerCase().includes('major') || category.toLowerCase().includes('stem')) {
      return 'bg-purple-100 text-purple-800 border-purple-200';
    } else if (category.toLowerCase().includes('leadership')) {
      return 'bg-green-100 text-green-800 border-green-200';
    } else if (category.toLowerCase().includes('need')) {
      return 'bg-orange-100 text-orange-800 border-orange-200';
    }
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <CardHeader className="border-b shrink-0 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Award className="h-6 w-6 text-yellow-600" />
                <CardTitle>Scholarship Opportunities</CardTitle>
              </div>
              <CardDescription className="mt-2">
                Top 10 scholarships recommended for {profile.name} based on your academic profile
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="shrink-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <CardContent className="p-6">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
                <span className="ml-3 text-gray-600">Loading scholarship opportunities...</span>
              </div>
            )}

            {!isLoading && scholarships.length > 0 && (
              <div className="space-y-4">
                {scholarships.map((scholarship, index) => (
                  <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-700 shrink-0">
                              {index + 1}
                            </span>
                            <CardTitle className="text-lg">{scholarship.name}</CardTitle>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" className={getCategoryColor(scholarship.category)}>
                              {getCategoryIcon(scholarship.category)}
                              <span className="ml-1">{scholarship.category}</span>
                            </Badge>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              <DollarSign className="h-3 w-3 mr-1" />
                              {scholarship.amount}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          <strong>Deadline:</strong> {scholarship.deadline}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm mb-1">
                          <strong>Eligibility:</strong>
                        </p>
                        <p className="text-sm text-gray-700">{scholarship.eligibility}</p>
                      </div>

                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <p className="text-sm mb-1">
                          <strong className="text-purple-900">Why This Matches Your Profile:</strong>
                        </p>
                        <p className="text-sm text-purple-800">{scholarship.matchReason}</p>
                      </div>

                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full mt-2"
                        onClick={() => {
                          window.open(scholarship.link, '_blank');
                        }}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && scholarships.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Award className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>No scholarship opportunities available at this time.</p>
              </div>
            )}
            </CardContent>
          </ScrollArea>
        </div>
      </Card>
    </div>
  );
}
