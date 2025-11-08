import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AdvisorAnnotation, AIAdvisingNote, StudentProfile } from '../types';
import { Share2, MessageSquare, CheckCircle, XCircle, AlertTriangle, Sparkles, Copy, Mail, Users } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AdvisorCollaborationProps {
  profile: StudentProfile;
  onBack: () => void;
}

export function AdvisorCollaboration({ profile, onBack }: AdvisorCollaborationProps) {
  const [shareLink, setShareLink] = useState<string>('');
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [annotations, setAnnotations] = useState<AdvisorAnnotation[]>([
    {
      id: '1',
      semesterId: 'fall2025',
      courseId: 'cs202',
      text: 'Consider taking this in Spring instead - lighter overall schedule',
      type: 'suggestion',
      createdBy: 'Dr. Sarah Johnson',
      createdAt: new Date('2024-11-01'),
    },
    {
      id: '2',
      semesterId: 'spring2026',
      text: 'This semester looks great! Approved for registration.',
      type: 'comment',
      createdBy: 'Dr. Sarah Johnson',
      createdAt: new Date('2024-11-03'),
    },
  ]);

  const [newAnnotation, setNewAnnotation] = useState('');
  const [annotationType, setAnnotationType] = useState<'comment' | 'concern' | 'suggestion'>('comment');

  const aiNotes: AIAdvisingNote[] = [
    {
      id: '1',
      category: 'concern',
      priority: 'high',
      title: 'Heavy Workload Alert',
      description: 'Fall 2025 schedule includes 3 high-difficulty courses. Student has work commitment of 20 hrs/week.',
      actionItems: [
        'Discuss workload distribution with student',
        'Consider moving one course to Spring 2026',
        'Ensure student is aware of tutoring resources',
      ],
    },
    {
      id: '2',
      category: 'recommendation',
      priority: 'medium',
      title: 'Summer Course Opportunity',
      description: 'Taking MATH 240 in Summer 2025 would reduce Fall workload and align with peer success patterns.',
      actionItems: [
        'Share summer course registration info',
        'Discuss financial aid for summer term',
      ],
    },
    {
      id: '3',
      category: 'milestone',
      priority: 'medium',
      title: 'Graduation Progress on Track',
      description: 'Student is progressing well toward Spring 2027 graduation. Currently 27% complete.',
      actionItems: [
        'Acknowledge student progress',
        'Review senior year planning in next meeting',
      ],
    },
    {
      id: '4',
      category: 'risk',
      priority: 'high',
      title: 'Critical Course Registration',
      description: 'CS 310 only offered in Spring, seats fill quickly. Student needs this for 3 senior courses.',
      actionItems: [
        'Priority registration reminder',
        'Have backup plan if course is full',
      ],
    },
  ];

  const generateShareLink = () => {
    const linkId = Math.random().toString(36).substring(2, 15);
    const link = `https://ontrac.app/shared/${linkId}`;
    setShareLink(link);
    setShowShareDialog(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    toast.success('Link copied to clipboard!');
  };

  const sendEmailToAdvisor = () => {
    toast.success('Email sent to advisor with plan link!');
    setShowShareDialog(false);
  };

  const addAnnotation = () => {
    if (!newAnnotation.trim()) return;

    const annotation: AdvisorAnnotation = {
      id: Date.now().toString(),
      semesterId: 'fall2025',
      text: newAnnotation,
      type: annotationType,
      createdBy: 'You',
      createdAt: new Date(),
    };

    setAnnotations([...annotations, annotation]);
    setNewAnnotation('');
    toast.success('Annotation added successfully!');
  };

  const getAnnotationIcon = (type: string) => {
    switch (type) {
      case 'concern':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      case 'suggestion':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-gray-600" />;
    }
  };

  const getAnnotationColor = (type: string) => {
    switch (type) {
      case 'concern':
        return 'border-orange-200 bg-orange-50';
      case 'suggestion':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'concern':
        return <AlertTriangle className="h-5 w-5 text-orange-600" />;
      case 'risk':
        return <XCircle className="h-5 w-5 text-red-600" />;
      case 'milestone':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      default:
        return <Sparkles className="h-5 w-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Users className="h-8 w-8 text-blue-600" />
            Advisor Collaboration
          </h1>
          <p className="text-gray-600">Share your plan and collaborate with your advisor</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Share Plan Section */}
      <Card className="border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5 text-blue-600" />
            Share Your Academic Plan
          </CardTitle>
          <CardDescription>
            Generate a secure link to share with your advisor
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Button onClick={generateShareLink} className="flex-1">
              <Share2 className="h-4 w-4 mr-2" />
              Generate Share Link
            </Button>
            <Button variant="outline" onClick={generateShareLink}>
              <Mail className="h-4 w-4 mr-2" />
              Email Advisor
            </Button>
          </div>

          {shareLink && (
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm">Plan shared successfully!</p>
                    <p className="text-xs text-gray-600 mt-1">Link expires in 30 days</p>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="ai-notes" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="ai-notes">AI Advising Notes</TabsTrigger>
          <TabsTrigger value="annotations">Advisor Comments</TabsTrigger>
          <TabsTrigger value="approvals">Semester Approvals</TabsTrigger>
        </TabsList>

        <TabsContent value="ai-notes" className="space-y-4">
          <Alert className="border-purple-200 bg-purple-50">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <AlertDescription>
              <strong>AI-Generated Notes:</strong> These notes are automatically generated to help 
              your advisor quickly understand your situation and provide better guidance.
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 gap-4">
            {aiNotes.map((note) => (
              <Card key={note.id} className="border-l-4" style={{
                borderLeftColor: note.priority === 'high' ? '#ef4444' : note.priority === 'medium' ? '#f59e0b' : '#6b7280'
              }}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {getCategoryIcon(note.category)}
                      <div>
                        <CardTitle className="text-lg">{note.title}</CardTitle>
                        <CardDescription className="mt-1">{note.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getPriorityColor(note.priority)}>
                      {note.priority} priority
                    </Badge>
                  </div>
                </CardHeader>
                {note.actionItems && (
                  <CardContent>
                    <div>
                      <p className="text-sm mb-2">Suggested Actions for Advisor:</p>
                      <ul className="space-y-2">
                        {note.actionItems.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Meeting Preparation Summary</CardTitle>
              <CardDescription>AI-generated talking points for your advising session</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="mb-2">Key Discussion Points:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5" />
                      <span>Review Fall 2025 workload (3 hard courses + 20hr work week)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5" />
                      <span>Discuss CS 310 registration strategy (Spring bottleneck course)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5" />
                      <span>Consider summer course option for MATH 240</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5" />
                      <span>Explore student's interest in AI/ML specialization</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="mb-2">Student Strengths:</p>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Maintaining strong GPA (3.45) with work commitments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>On track for on-time graduation (Spring 2027)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Proactive planning and engagement with academic path</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="annotations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Add Comment or Suggestion</CardTitle>
              <CardDescription>
                Advisors can add notes and suggestions to your plan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Comment Type</Label>
                <div className="flex gap-2">
                  <Button
                    variant={annotationType === 'comment' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnnotationType('comment')}
                  >
                    Comment
                  </Button>
                  <Button
                    variant={annotationType === 'suggestion' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnnotationType('suggestion')}
                  >
                    Suggestion
                  </Button>
                  <Button
                    variant={annotationType === 'concern' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAnnotationType('concern')}
                  >
                    Concern
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="annotation">Your Note</Label>
                <Textarea
                  id="annotation"
                  value={newAnnotation}
                  onChange={(e) => setNewAnnotation(e.target.value)}
                  placeholder="Add a comment, suggestion, or concern about the student's plan..."
                  rows={3}
                />
              </div>

              <Button onClick={addAnnotation} disabled={!newAnnotation.trim()}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Add Annotation
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {annotations.map((annotation) => (
              <Card key={annotation.id} className={getAnnotationColor(annotation.type)}>
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    {getAnnotationIcon(annotation.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm">{annotation.createdBy}</p>
                        <Badge variant="outline" className="text-xs">
                          {annotation.type}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {annotation.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm">{annotation.text}</p>
                      {annotation.courseId && (
                        <p className="text-xs text-gray-500 mt-1">
                          Related to: {annotation.courseId.toUpperCase()}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Semester Approval Status</CardTitle>
              <CardDescription>
                Track which semesters have been reviewed and approved by your advisor
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { semester: 'Fall 2024', status: 'approved', approvedBy: 'Dr. Sarah Johnson', date: 'Aug 15, 2024', note: 'Great first semester plan!' },
                  { semester: 'Spring 2025', status: 'approved', approvedBy: 'Dr. Sarah Johnson', date: 'Nov 3, 2024', note: 'Approved for registration' },
                  { semester: 'Fall 2025', status: 'needs-revision', approvedBy: 'Dr. Sarah Johnson', date: 'Nov 5, 2024', note: 'Consider reducing course load - see annotations' },
                  { semester: 'Spring 2026', status: 'pending', approvedBy: undefined, date: undefined, note: undefined },
                ].map((approval, index) => (
                  <div
                    key={index}
                    className={`p-4 border-2 rounded-lg ${
                      approval.status === 'approved' ? 'border-green-200 bg-green-50' :
                      approval.status === 'needs-revision' ? 'border-orange-200 bg-orange-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {approval.status === 'approved' && <CheckCircle className="h-5 w-5 text-green-600" />}
                        {approval.status === 'needs-revision' && <AlertTriangle className="h-5 w-5 text-orange-600" />}
                        {approval.status === 'pending' && <XCircle className="h-5 w-5 text-gray-400" />}
                        <p>{approval.semester}</p>
                      </div>
                      <Badge
                        variant={
                          approval.status === 'approved' ? 'default' :
                          approval.status === 'needs-revision' ? 'destructive' :
                          'secondary'
                        }
                      >
                        {approval.status === 'approved' ? 'Approved' :
                         approval.status === 'needs-revision' ? 'Needs Revision' :
                         'Pending Review'}
                      </Badge>
                    </div>
                    {approval.note && (
                      <div className="mt-2 p-3 bg-white rounded border">
                        <p className="text-sm text-gray-600 mb-1">Advisor Note:</p>
                        <p className="text-sm">{approval.note}</p>
                        {approval.approvedBy && approval.date && (
                          <p className="text-xs text-gray-500 mt-2">
                            {approval.approvedBy} • {approval.date}
                          </p>
                        )}
                      </div>
                    )}
                    {approval.status === 'pending' && (
                      <p className="text-sm text-gray-500 mt-2">
                        Waiting for advisor review
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Request Approval</CardTitle>
              <CardDescription>
                Submit your updated plan for advisor review
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={() => toast.success('Approval request sent to advisor!')}>
                <Mail className="h-4 w-4 mr-2" />
                Request Approval for Fall 2025
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Your Academic Plan</DialogTitle>
            <DialogDescription>
              Share this secure link with your advisor to collaborate on your plan
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Shareable Link</Label>
              <div className="flex gap-2">
                <Input value={shareLink} readOnly />
                <Button variant="outline" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                This link will expire in 30 days and can be accessed by anyone with the link.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="advisor-email">Or Email Directly to Advisor</Label>
              <Input
                id="advisor-email"
                type="email"
                placeholder="advisor@university.edu"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={sendEmailToAdvisor} className="flex-1">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>
              <Button variant="outline" onClick={() => setShowShareDialog(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
