import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { StudentProfile } from '../types';
import { User, GraduationCap, Bell, Calendar, Target, Save, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProfileSettingsProps {
  profile: StudentProfile;
  onSave: (profile: StudentProfile) => void;
  onClose: () => void;
}

export function ProfileSettings({ profile, onSave, onClose }: ProfileSettingsProps) {
  const [editedProfile, setEditedProfile] = useState<StudentProfile>(profile);
  const [notifications, setNotifications] = useState({
    courseUpdates: true,
    deadlines: true,
    grades: true,
    advisorMessages: true,
    systemUpdates: false,
  });

  const handleSaveProfile = () => {
    onSave(editedProfile);
    toast.success('Profile updated successfully!');
    if (editedProfile.major !== profile.major) {
      toast.info('Courses updated to match your new major.');
    }
    onClose();
  };

  const updateConstraints = (field: string, value: any) => {
    setEditedProfile({
      ...editedProfile,
      constraints: { ...editedProfile.constraints, [field]: value },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 mb-1">
            <User className="h-6 w-6 text-blue-600" />
            Profile Settings
          </h2>
          <p className="text-gray-600 text-sm">
            Manage your academic profile and preferences
          </p>
        </div>
        <Button variant="outline" onClick={onClose} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      <Tabs defaultValue="academic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="academic" className="gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden sm:inline">Academic</span>
          </TabsTrigger>
          <TabsTrigger value="preferences" className="gap-2">
            <Target className="h-4 w-4" />
            <span className="hidden sm:inline">Preferences</span>
          </TabsTrigger>
          <TabsTrigger value="schedule" className="gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Schedule</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="academic" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Academic Information</CardTitle>
              <CardDescription>
                Update your basic academic details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={editedProfile.name}
                  onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@university.edu"
                  defaultValue="demo@university.edu"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="school">School / University</Label>
                <Input
                  id="school"
                  value={editedProfile.school}
                  onChange={(e) => setEditedProfile({ ...editedProfile, school: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="major">Major</Label>
                  <Select
                    value={editedProfile.major}
                    onValueChange={(value) => setEditedProfile({ ...editedProfile, major: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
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
                    value={editedProfile.classStanding}
                    onValueChange={(value) => setEditedProfile({ ...editedProfile, classStanding: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Freshman">Freshman</SelectItem>
                      <SelectItem value="Sophomore">Sophomore</SelectItem>
                      <SelectItem value="Junior">Junior</SelectItem>
                      <SelectItem value="Senior">Senior</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="minor">Minor (Optional)</Label>
                <Input
                  id="minor"
                  placeholder="e.g., Mathematics, Business Analytics"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expected-grad">Expected Graduation</Label>
                <Select defaultValue="spring2027">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fall2025">Fall 2025</SelectItem>
                    <SelectItem value="spring2026">Spring 2026</SelectItem>
                    <SelectItem value="fall2026">Fall 2026</SelectItem>
                    <SelectItem value="spring2027">Spring 2027</SelectItem>
                    <SelectItem value="fall2027">Fall 2027</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Learning Preferences</CardTitle>
              <CardDescription>
                Customize your academic journey
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="workload">Preferred Workload</Label>
                <Select
                  value={editedProfile.workloadPreference}
                  onValueChange={(value) => setEditedProfile({ ...editedProfile, workloadPreference: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time (12-18 credits)</SelectItem>
                    <SelectItem value="Part-time">Part-time (6-11 credits)</SelectItem>
                    <SelectItem value="Accelerated">Accelerated (18+ credits)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="difficulty">Preferred Course Difficulty</Label>
                <Select defaultValue="balanced">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="challenging">More Challenging</SelectItem>
                    <SelectItem value="balanced">Balanced Mix</SelectItem>
                    <SelectItem value="easier">Lighter Load</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interests">Academic Interests</Label>
                <Textarea
                  id="interests"
                  placeholder="e.g., Artificial Intelligence, Web Development, Data Analytics..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="career-goals">Career Goals</Label>
                <Textarea
                  id="career-goals"
                  placeholder="Share your career aspirations to get better recommendations..."
                  rows={3}
                />
              </div>

              <div className="space-y-3 pt-2">
                <Label>Course Selection Priorities</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Prioritize early graduation</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avoid Friday classes</span>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Prefer morning classes</span>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Maximize GPA potential</span>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Schedule Constraints</CardTitle>
              <CardDescription>
                Set your availability and scheduling preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Summer Courses</Label>
                <Select 
                  value={editedProfile.constraints?.summerCourses}
                  onValueChange={(value) => updateConstraints('summerCourses', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes, plan summer courses</SelectItem>
                    <SelectItem value="maybe">Maybe, if needed</SelectItem>
                    <SelectItem value="no">No summer courses</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Work Schedule</Label>
                <Select 
                  value={editedProfile.constraints?.workSchedule}
                  onValueChange={(value) => updateConstraints('workSchedule', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select work schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No work commitments</SelectItem>
                    <SelectItem value="part-time">Part-time job</SelectItem>
                    <SelectItem value="full-time">Full-time work</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Earliest Class Time</Label>
                <Select defaultValue="8am">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8am">8:00 AM</SelectItem>
                    <SelectItem value="9am">9:00 AM</SelectItem>
                    <SelectItem value="10am">10:00 AM</SelectItem>
                    <SelectItem value="11am">11:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Latest Class Time</Label>
                <Select defaultValue="6pm">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3pm">3:00 PM</SelectItem>
                    <SelectItem value="5pm">5:00 PM</SelectItem>
                    <SelectItem value="6pm">6:00 PM</SelectItem>
                    <SelectItem value="8pm">8:00 PM</SelectItem>
                    <SelectItem value="9pm">9:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-2">
                <Label>Days Unavailable</Label>
                <div className="grid grid-cols-2 gap-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                    <div key={day} className="flex items-center justify-between border rounded-md p-3">
                      <span className="text-sm">{day}</span>
                      <Switch />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="other-constraints">Other Constraints</Label>
                <Textarea
                  id="other-constraints"
                  placeholder="e.g., Athletic practice 3-5 PM, Need Wednesdays free for lab, etc."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Control what alerts and updates you receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Course Updates</Label>
                    <p className="text-sm text-gray-600">
                      Get notified about course changes, seat availability, and waitlist updates
                    </p>
                  </div>
                  <Switch
                    checked={notifications.courseUpdates}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, courseUpdates: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Registration Deadlines</Label>
                    <p className="text-sm text-gray-600">
                      Reminders for registration dates, add/drop deadlines, and important dates
                    </p>
                  </div>
                  <Switch
                    checked={notifications.deadlines}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, deadlines: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Grade Updates</Label>
                    <p className="text-sm text-gray-600">
                      Notifications when new grades are posted or GPA changes
                    </p>
                  </div>
                  <Switch
                    checked={notifications.grades}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, grades: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Advisor Messages</Label>
                    <p className="text-sm text-gray-600">
                      Messages and feedback from your academic advisor
                    </p>
                  </div>
                  <Switch
                    checked={notifications.advisorMessages}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, advisorMessages: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>System Updates</Label>
                    <p className="text-sm text-gray-600">
                      Updates about new features and system maintenance
                    </p>
                  </div>
                  <Switch
                    checked={notifications.systemUpdates}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, systemUpdates: checked })
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="space-y-2">
                  <Label>Notification Method</Label>
                  <Select defaultValue="both">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email Only</SelectItem>
                      <SelectItem value="app">In-App Only</SelectItem>
                      <SelectItem value="both">Email + In-App</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Quiet Hours</Label>
                <p className="text-sm text-gray-600 mb-2">
                  Don't send notifications during these hours
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm">From</Label>
                    <Select defaultValue="10pm">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9pm">9:00 PM</SelectItem>
                        <SelectItem value="10pm">10:00 PM</SelectItem>
                        <SelectItem value="11pm">11:00 PM</SelectItem>
                        <SelectItem value="12am">12:00 AM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">To</Label>
                    <Select defaultValue="7am">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6am">6:00 AM</SelectItem>
                        <SelectItem value="7am">7:00 AM</SelectItem>
                        <SelectItem value="8am">8:00 AM</SelectItem>
                        <SelectItem value="9am">9:00 AM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex gap-3 justify-end pt-4 border-t">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSaveProfile} className="gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
