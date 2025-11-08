import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { StudentProfile } from '../types';
import { GraduationCap, Briefcase, Calendar, Target, X, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_SAMPLE_PROFILES, getSampleProfile } from '../data/sampleProfiles';

interface OnboardingProps {
  onComplete: (profile: StudentProfile) => void;
  onSkip?: () => void;
}

export function Onboarding({ onComplete, onSkip }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<StudentProfile>>({
    constraints: {},
    interests: [],
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(profile as StudentProfile);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const updateProfile = (field: string, value: any) => {
    setProfile({ ...profile, [field]: value });
  };

  const updateConstraints = (field: string, value: any) => {
    setProfile({
      ...profile,
      constraints: { ...profile.constraints, [field]: value },
    });
  };

  const toggleInterest = (interest: string) => {
    const interests = profile.interests || [];
    if (interests.includes(interest)) {
      setProfile({
        ...profile,
        interests: interests.filter((i) => i !== interest),
      });
    } else {
      setProfile({ ...profile, interests: [...interests, interest] });
    }
  };

  const loadSampleProfile = () => {
    if (profile.major && profile.classStanding) {
      const sample = getSampleProfile(profile.major, profile.classStanding);
      if (sample) {
        setProfile({
          ...sample,
          name: sample.name,
          school: sample.school,
          major: sample.major,
          classStanding: sample.classStanding,
          workloadPreference: sample.workloadPreference,
          targetGraduationDate: sample.targetGraduationDate,
          constraints: sample.constraints,
          interests: sample.interests,
        });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-2xl max-h-[95vh] overflow-y-auto"
      >
        <Card className="shadow-2xl border-2">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50 px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md shrink-0">
                  <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-base sm:text-lg md:text-xl break-words">Welcome to OnTrac</CardTitle>
                  <CardDescription className="text-xs sm:text-sm mt-0.5 sm:mt-1">Let's build your personalized graduation roadmap</CardDescription>
                </div>
              </div>
              {onSkip && (
                <Button variant="ghost" size="icon" onClick={onSkip} className="shrink-0">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <Progress value={progress} className="mt-3 sm:mt-4 h-2" />
            <p className="text-xs sm:text-sm text-gray-500 mt-2">
              Step {step} of {totalSteps}
            </p>
          </CardHeader>

          <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 max-h-[55vh] sm:max-h-[60vh] overflow-y-auto">
            {step === 1 && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="flex items-center gap-2 text-base sm:text-lg">
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                  Academic Information
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name || ''}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="school">School / University</Label>
                  <Input
                    id="school"
                    value={profile.school || ''}
                    onChange={(e) => updateProfile('school', e.target.value)}
                    placeholder="e.g., State University"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="major">Major</Label>
                  <Select
                    value={profile.major}
                    onValueChange={(value) => updateProfile('major', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your major" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Data Science">Data Science</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                      <SelectItem value="Engineering">Engineering</SelectItem>
                      <SelectItem value="Psychology">Psychology</SelectItem>
                      <SelectItem value="Biology">Biology</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="History">History</SelectItem>
                      <SelectItem value="Nursing">Nursing</SelectItem>
                      <SelectItem value="Political Science">Political Science</SelectItem>
                      <SelectItem value="Economics">Economics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="standing">Class Standing</Label>
                  <Select
                    value={profile.classStanding}
                    onValueChange={(value: any) => updateProfile('classStanding', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select class standing" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Freshman">Freshman</SelectItem>
                      <SelectItem value="Sophomore">Sophomore</SelectItem>
                      <SelectItem value="Junior">Junior</SelectItem>
                      <SelectItem value="Senior">Senior</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {profile.major && profile.classStanding && getSampleProfile(profile.major, profile.classStanding) && (
                  <div className="pt-2 border-t">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={loadSampleProfile}
                      className="w-full gap-2"
                    >
                      <Users className="h-4 w-4" />
                      Load Sample {profile.classStanding} {profile.major} Profile
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2 text-center">
                      Populate with realistic course history for testing
                    </p>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="flex items-center gap-2 text-base sm:text-lg">
                  <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                  Workload & Schedule Preferences
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="workload">Preferred Workload</Label>
                  <Select
                    value={profile.workloadPreference}
                    onValueChange={(value: any) => updateProfile('workloadPreference', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select workload" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full-time">Full-time (12-18 credits/semester)</SelectItem>
                      <SelectItem value="Part-time">Part-time (6-11 credits/semester)</SelectItem>
                      <SelectItem value="Max hours">Max hours (18+ credits/semester)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="graduation">Target Graduation Date (Optional)</Label>
                  <Input
                    id="graduation"
                    type="month"
                    value={profile.targetGraduationDate || ''}
                    onChange={(e) => updateProfile('targetGraduationDate', e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="flex items-center gap-2 text-base sm:text-lg">
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                  Constraints & Commitments
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="work">Work Schedule (hours/week)</Label>
                  <Input
                    id="work"
                    type="number"
                    value={profile.constraints?.workHours || ''}
                    onChange={(e) => updateConstraints('workHours', e.target.value)}
                    placeholder="e.g., 20"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="athlete"
                    checked={profile.constraints?.athletePractice || false}
                    onCheckedChange={(checked) => updateConstraints('athletePractice', checked)}
                  />
                  <Label htmlFor="athlete">I am a student athlete with practice commitments</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="commuter"
                    checked={profile.constraints?.commuter || false}
                    onCheckedChange={(checked) => updateConstraints('commuter', checked)}
                  />
                  <Label htmlFor="commuter">I am a commuter student</Label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accommodations">Accommodations or Special Needs</Label>
                  <Textarea
                    id="accommodations"
                    value={profile.constraints?.accommodations || ''}
                    onChange={(e) => updateConstraints('accommodations', e.target.value)}
                    placeholder="e.g., Require morning classes only, need disability accommodations..."
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="flex items-center gap-2 text-base sm:text-lg">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5" />
                  Goals & Interests
                </h3>

                <div className="space-y-2">
                  <Label className="text-sm sm:text-base">Select your interests (check all that apply)</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {[
                      'Research',
                      'Internships',
                      'Study Abroad',
                      'Honors Program',
                      'Minor/Certificate',
                      'Graduate School',
                      'Leadership',
                      'Entrepreneurship',
                    ].map((interest) => (
                      <div key={interest} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest}
                          checked={profile.interests?.includes(interest)}
                          onCheckedChange={() => toggleInterest(interest)}
                        />
                        <Label htmlFor={interest}>{interest}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-0 pt-4 border-t">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="w-full sm:w-auto order-2 sm:order-1"
              >
                Back
              </Button>
              <Button onClick={handleNext} className="w-full sm:w-auto order-1 sm:order-2">
                {step === totalSteps ? 'Complete Setup' : 'Next'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
