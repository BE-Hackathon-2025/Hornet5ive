import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Calendar } from './ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Appointment } from '../types';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Video, 
  Phone,
  CheckCircle,
  User,
  Mail,
  MessageSquare
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AdvisorSchedulingProps {
  onBack: () => void;
}

export function AdvisorScheduling({ onBack }: AdvisorSchedulingProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [meetingType, setMeetingType] = useState<'in-person' | 'virtual' | 'phone'>('virtual');
  const [notes, setNotes] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const advisors = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      title: 'Academic Advisor - Computer Science',
      email: 'sjohnson@university.edu',
      phone: '(555) 123-4567',
      office: 'Engineering Building, Room 301',
      specialties: ['Academic Planning', 'Career Guidance', 'Course Selection'],
      availability: {
        monday: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM'],
        tuesday: ['10:00 AM', '11:00 AM', '1:00 PM'],
        wednesday: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM'],
        thursday: ['10:00 AM', '11:00 AM', '1:00 PM'],
        friday: ['9:00 AM', '10:00 AM']
      }
    },
    {
      id: '2',
      name: 'Prof. Michael Chen',
      title: 'Faculty Advisor - AI/ML Track',
      email: 'mchen@university.edu',
      phone: '(555) 234-5678',
      office: 'Computer Science Building, Room 205',
      specialties: ['Research Opportunities', 'Graduate School', 'ML Career Paths'],
      availability: {
        tuesday: ['2:00 PM', '3:00 PM', '4:00 PM'],
        thursday: ['2:00 PM', '3:00 PM', '4:00 PM']
      }
    }
  ];

  const [selectedAdvisor, setSelectedAdvisor] = useState(advisors[0]);

  const upcomingAppointments: Appointment[] = [
    {
      id: '1',
      advisorName: 'Dr. Sarah Johnson',
      advisorTitle: 'Academic Advisor',
      date: new Date('2024-11-12T14:00:00'),
      duration: 30,
      location: 'Zoom Meeting',
      type: 'virtual',
      status: 'scheduled',
      notes: 'Discuss Fall 2025 schedule and prerequisite concerns'
    },
    {
      id: '2',
      advisorName: 'Prof. Michael Chen',
      advisorTitle: 'Faculty Advisor',
      date: new Date('2024-11-20T15:00:00'),
      duration: 45,
      location: 'CS Building, Room 205',
      type: 'in-person',
      status: 'scheduled',
      notes: 'Explore ML research opportunities'
    }
  ];

  const pastAppointments: Appointment[] = [
    {
      id: '3',
      advisorName: 'Dr. Sarah Johnson',
      advisorTitle: 'Academic Advisor',
      date: new Date('2024-10-15T10:00:00'),
      duration: 30,
      location: 'Engineering Building, Room 301',
      type: 'in-person',
      status: 'completed',
      notes: 'Reviewed freshman year progress'
    }
  ];

  const getAvailableTimesForDate = (date: Date) => {
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const availability = selectedAdvisor.availability[dayName as keyof typeof selectedAdvisor.availability];
    
    if (!availability) return [];
    
    // Filter out times that conflict with student's schedule
    // Mock student schedule conflicts
    const studentConflicts = ['10:00 AM', '11:00 AM']; // Tu/Th conflicts
    
    return availability.filter(time => {
      if (dayName === 'tuesday' || dayName === 'thursday') {
        return !studentConflicts.includes(time);
      }
      return true;
    });
  };

  const availableTimes = selectedDate ? getAvailableTimesForDate(selectedDate) : [];

  const handleScheduleAppointment = () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select a date and time');
      return;
    }

    setShowConfirmation(true);
    setTimeout(() => {
      toast.success('Appointment scheduled successfully!');
      setShowConfirmation(false);
      setSelectedTime('');
      setNotes('');
    }, 2000);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    toast.success('Appointment cancelled');
  };

  const getMeetingIcon = (type: string) => {
    switch (type) {
      case 'virtual':
        return <Video className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <CalendarIcon className="h-8 w-8 text-blue-600" />
            Advisor Scheduling
          </h1>
          <p className="text-gray-600">Book appointments with your academic advisors</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      <Tabs defaultValue="schedule" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="schedule">Schedule Appointment</TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="past">Past Appointments</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-6">
          {/* Advisor Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Your Advisor</CardTitle>
              <CardDescription>Choose the advisor you'd like to meet with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {advisors.map((advisor) => (
                  <Card 
                    key={advisor.id}
                    className={`cursor-pointer transition-all ${
                      selectedAdvisor.id === advisor.id 
                        ? 'border-blue-500 bg-blue-50 border-2' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => {
                      setSelectedAdvisor(advisor);
                      setSelectedTime('');
                    }}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-blue-600 text-white">
                            {advisor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-semibold">{advisor.name}</p>
                          <p className="text-sm text-gray-600">{advisor.title}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {advisor.specialties.map((specialty, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex gap-4 mt-3 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {advisor.email}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {advisor.office}
                            </div>
                          </div>
                        </div>
                        {selectedAdvisor.id === advisor.id && (
                          <CheckCircle className="h-6 w-6 text-blue-600" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
                <CardDescription>Choose a day that works for you</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  disabled={(date) => {
                    const day = date.getDay();
                    return day === 0 || day === 6 || date < new Date();
                  }}
                />
                
                {selectedDate && (
                  <Alert className="mt-4 border-blue-200 bg-blue-50">
                    <CalendarIcon className="h-4 w-4 text-blue-600" />
                    <AlertDescription>
                      Selected: {selectedDate.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'long', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Time Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Available Times</CardTitle>
                <CardDescription>
                  Times that work for both you and {selectedAdvisor.name.split(' ')[1]}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedDate ? (
                  <>
                    {availableTimes.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2">
                        {availableTimes.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? 'default' : 'outline'}
                            className="h-auto py-3"
                            onClick={() => setSelectedTime(time)}
                          >
                            <Clock className="h-4 w-4 mr-2" />
                            {time}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <Alert className="border-orange-200 bg-orange-50">
                        <AlertDescription>
                          No available times on this day. Please select another date.
                        </AlertDescription>
                      </Alert>
                    )}

                    {availableTimes.length > 0 && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-800">
                          <CheckCircle className="h-4 w-4 inline mr-1" />
                          These times work with your class and work schedule
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-8">
                    Please select a date first
                  </p>
                )}

                {selectedTime && (
                  <div className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Meeting Type</Label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant={meetingType === 'virtual' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setMeetingType('virtual')}
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Virtual
                        </Button>
                        <Button
                          variant={meetingType === 'in-person' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setMeetingType('in-person')}
                        >
                          <MapPin className="h-4 w-4 mr-1" />
                          In-Person
                        </Button>
                        <Button
                          variant={meetingType === 'phone' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setMeetingType('phone')}
                        >
                          <Phone className="h-4 w-4 mr-1" />
                          Phone
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Meeting Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="What would you like to discuss?"
                        rows={3}
                      />
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={handleScheduleAppointment}
                      disabled={showConfirmation}
                    >
                      {showConfirmation ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2 animate-pulse" />
                          Scheduling...
                        </>
                      ) : (
                        <>
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          Schedule Appointment
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAppointments.length > 0 ? (
            <>
              {upcomingAppointments.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-600 text-white">
                          {appointment.advisorName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold">{appointment.advisorName}</p>
                            <p className="text-sm text-gray-600">{appointment.advisorTitle}</p>
                          </div>
                          <Badge variant="secondary">Scheduled</Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4 text-gray-500" />
                            {appointment.date.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-500" />
                            {appointment.date.toLocaleTimeString('en-US', { 
                              hour: 'numeric',
                              minute: '2-digit'
                            })} ({appointment.duration} min)
                          </div>
                          <div className="flex items-center gap-2 col-span-2">
                            {getMeetingIcon(appointment.type)}
                            {appointment.location}
                          </div>
                        </div>

                        {appointment.notes && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-1">Meeting Notes:</p>
                            <p className="text-sm">{appointment.notes}</p>
                          </div>
                        )}

                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline">
                            <CalendarIcon className="h-3 w-3 mr-1" />
                            Add to Calendar
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Prepare with OnTracBot
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleCancelAppointment(appointment.id)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No upcoming appointments</p>
                <Button className="mt-4" onClick={() => {}}>
                  Schedule Your First Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastAppointments.map((appointment) => (
            <Card key={appointment.id} className="opacity-75">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gray-600 text-white">
                      {appointment.advisorName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{appointment.advisorName}</p>
                        <p className="text-sm text-gray-600">{appointment.advisorTitle}</p>
                      </div>
                      <Badge variant="outline">Completed</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mt-3 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        {appointment.date.toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {appointment.duration} minutes
                      </div>
                    </div>

                    {appointment.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">{appointment.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
