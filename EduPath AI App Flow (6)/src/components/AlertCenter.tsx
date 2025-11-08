import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert as AlertUI, AlertDescription } from './ui/alert';
import { ScrollArea } from './ui/scroll-area';
import { Alert } from '../types';
import { 
  Bell, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  XCircle,
  Calendar,
  Users,
  BookOpen,
  Clock,
  TrendingUp,
  X,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface AlertCenterProps {
  onBack: () => void;
  onOpenChat?: () => void;
  initialAlerts?: Alert[];
  onAlertsChange?: (alerts: Alert[]) => void;
}

export function AlertCenter({ onBack, onOpenChat, initialAlerts, onAlertsChange }: AlertCenterProps) {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts || [
    {
      id: '1',
      type: 'urgent',
      priority: 'high',
      title: 'CS 310 Seat Available!',
      description: 'A seat just opened in CS 310 Section 02 (Tu/Th 1:00-2:15pm). This is the course you\'ve been waitlisted for.',
      action: {
        label: 'Register Now',
        type: 'fix'
      },
      courseId: 'cs310',
      timestamp: new Date(Date.now() - 5 * 60000),
      isRead: false
    },
    {
      id: '2',
      type: 'urgent',
      priority: 'high',
      title: 'Registration Deadline Tomorrow',
      description: 'Spring 2026 registration closes tomorrow at 5:00 PM. You have 3 courses in your cart that aren\'t registered yet.',
      action: {
        label: 'Complete Registration',
        type: 'fix'
      },
      timestamp: new Date(Date.now() - 2 * 3600000),
      isRead: false
    },
    {
      id: '3',
      type: 'warning',
      priority: 'high',
      title: 'Course Capacity Warning',
      description: 'MATH 240 is 92% full (23/25 seats). Register soon to avoid being closed out.',
      action: {
        label: 'Register Now',
        type: 'fix'
      },
      courseId: 'math240',
      timestamp: new Date(Date.now() - 4 * 3600000),
      isRead: false
    },
    {
      id: '4',
      type: 'warning',
      priority: 'medium',
      title: 'Prerequisite Issue Detected',
      description: 'CS 450 (Machine Learning) requires CS 310 and MATH 240. You\'re missing MATH 240.',
      action: {
        label: 'Fix Schedule',
        type: 'fix'
      },
      courseId: 'cs450',
      timestamp: new Date(Date.now() - 6 * 3600000),
      isRead: true
    },
    {
      id: '5',
      type: 'info',
      priority: 'medium',
      title: 'Advisor Meeting Reminder',
      description: 'Your advising appointment with Dr. Johnson is scheduled for Nov 12 at 2:00 PM.',
      action: {
        label: 'View Details',
        type: 'view'
      },
      timestamp: new Date(Date.now() - 24 * 3600000),
      isRead: true
    },
    {
      id: '6',
      type: 'info',
      priority: 'medium',
      title: 'New Course Recommendation',
      description: 'Based on your interests in ML, we recommend adding CS 485 (Natural Language Processing) to your plan.',
      action: {
        label: 'View Course',
        type: 'view'
      },
      courseId: 'cs485',
      timestamp: new Date(Date.now() - 48 * 3600000),
      isRead: true
    },
    {
      id: '7',
      type: 'warning',
      priority: 'medium',
      title: 'Graduation Date Changed',
      description: 'Your projected graduation date moved from Fall 2026 to Spring 2027 due to prerequisite chain delays.',
      action: {
        label: 'View Impact',
        type: 'view'
      },
      timestamp: new Date(Date.now() - 96 * 3600000),
      isRead: true
    }
  ]);

  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  // Sync with initialAlerts when it changes
  useEffect(() => {
    if (initialAlerts) {
      setAlerts(initialAlerts);
    }
  }, [initialAlerts]);

  const unreadCount = alerts.filter(a => !a.isRead).length;
  const urgentAlerts = alerts.filter(a => a.type === 'urgent' && !a.isRead);
  const warningAlerts = alerts.filter(a => a.type === 'warning' && !a.isRead);
  const infoAlerts = alerts.filter(a => (a.type === 'info' || a.type === 'success') && !a.isRead);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      default:
        return <Info className="h-4 w-4 text-blue-600" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-orange-200 bg-orange-50';
      case 'success':
        return 'border-green-200 bg-green-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((Date.now() - timestamp.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const handleAlertAction = (alert: Alert) => {
    switch (alert.action?.type) {
      case 'fix':
        if (alert.title.includes('CS 310') || alert.title.includes('cs310') || alert.courseId === 'cs310') {
          toast.success('Registering for CS 310...');
          setTimeout(() => {
            toast.success('Successfully registered for CS 310!');
            dismissAlert(alert.id);
          }, 1500);
        } else if (alert.title.includes('Registration Deadline')) {
          toast.success('Completing registration...');
          setTimeout(() => {
            toast.success('Registration completed for all courses!');
            dismissAlert(alert.id);
          }, 1500);
        } else if (alert.title.includes('MATH 240') || alert.courseId === 'math240') {
          toast.success('Registering for MATH 240...');
          setTimeout(() => {
            toast.success('Successfully registered for MATH 240!');
            dismissAlert(alert.id);
          }, 1500);
        } else {
          toast.success('Action completed successfully!');
          setTimeout(() => {
            dismissAlert(alert.id);
          }, 1500);
        }
        break;
      case 'view':
        toast.info('Opening details...');
        markAsRead(alert.id);
        break;
      case 'schedule':
        toast.info('Opening advisor scheduling...');
        markAsRead(alert.id);
        break;
    }
  };

  const markAsRead = (alertId: string) => {
    const updatedAlerts = alerts.map(a => 
      a.id === alertId ? { ...a, isRead: true } : a
    );
    setAlerts(updatedAlerts);
    if (onAlertsChange) {
      onAlertsChange(updatedAlerts);
    }
  };

  const markAllAsRead = () => {
    const updatedAlerts = alerts.map(a => ({ ...a, isRead: true }));
    setAlerts(updatedAlerts);
    if (onAlertsChange) {
      onAlertsChange(updatedAlerts);
    }
    toast.success('All alerts marked as read');
  };

  const dismissAlert = (alertId: string) => {
    const updatedAlerts = alerts.filter(a => a.id !== alertId);
    setAlerts(updatedAlerts);
    if (onAlertsChange) {
      onAlertsChange(updatedAlerts);
    }
    toast.success('Alert dismissed');
  };

  const openInChat = (alert: Alert) => {
    toast.info('Opening in OnTracBot...');
    if (onOpenChat) {
      onOpenChat();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Bell className="h-8 w-8 text-blue-600" />
            Alert Center
          </h1>
          <p className="text-gray-600">Stay on top of important deadlines and opportunities</p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              Mark All as Read
            </Button>
          )}
          <Button variant="outline" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Alerts</p>
                <p className="text-2xl mt-1">{alerts.length}</p>
              </div>
              <Bell className="h-6 w-6 text-gray-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">Urgent</p>
                <p className="text-2xl mt-1">{urgentAlerts.length}</p>
              </div>
              <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600">Warnings</p>
                <p className="text-2xl mt-1">{warningAlerts.length}</p>
              </div>
              <AlertTriangle className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Info</p>
                <p className="text-2xl mt-1">{infoAlerts.length}</p>
              </div>
              <Info className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Priority Alert */}
      {urgentAlerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AlertUI className="border-red-200 bg-red-50 border-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <AlertDescription>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="mb-1">
                    <strong className="text-red-900">{urgentAlerts[0].title}</strong>
                  </p>
                  <p className="text-sm text-red-800 mb-3">{urgentAlerts[0].description}</p>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleAlertAction(urgentAlerts[0])}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      {urgentAlerts[0].action?.label || 'Fix Now'}
                    </Button>
                    {onOpenChat && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => openInChat(urgentAlerts[0])}
                      >
                        Ask OnTracBot
                      </Button>
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => dismissAlert(urgentAlerts[0].id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </AlertDescription>
          </AlertUI>
        </motion.div>
      )}



      {/* All Alerts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Alerts</CardTitle>
              <CardDescription>
                {unreadCount > 0 ? `${unreadCount} unread alert${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-3">
              <AnimatePresence>
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card 
                      className={`${getAlertColor(alert.type)} ${!alert.isRead ? 'border-2' : ''} cursor-pointer`}
                      onClick={() => setSelectedAlert(alert)}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {getAlertIcon(alert.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className={!alert.isRead ? 'font-semibold' : ''}>
                                  {alert.title}
                                </p>
                                {!alert.isRead && (
                                  <Badge variant="destructive" className="text-xs">
                                    New
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500 whitespace-nowrap">
                                  {getTimeAgo(alert.timestamp)}
                                </span>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    dismissAlert(alert.id);
                                  }}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                            <p className="text-sm text-gray-700 mb-3">{alert.description}</p>
                            <div className="flex gap-2">
                              {alert.action && (
                                <Button 
                                  size="sm" 
                                  variant={alert.type === 'urgent' ? 'default' : 'outline'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAlertAction(alert);
                                  }}
                                >
                                  {alert.action.label}
                                </Button>
                              )}
                              {onOpenChat && !alert.isRead && (
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openInChat(alert);
                                  }}
                                >
                                  Ask OnTracBot
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
