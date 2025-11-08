import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { ChatMessage, StudentProfile } from '../types';
import { AIService } from '../services/aiService';
import { GeminiService } from '../services/geminiService';
import { MessageSquare, Send, Sparkles, Calendar, AlertTriangle, BookOpen, TrendingUp, Brain, Sparkle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface EduBotProps {
  isFullPage?: boolean;
  profile?: StudentProfile;
  onClose?: () => void;
}

export function EduBot({ isFullPage = false, profile, onClose }: EduBotProps) {
  // Default profile if not provided
  const studentProfile = profile || {
    name: 'Student',
    school: 'University',
    major: 'Computer Science',
    classStanding: 'Sophomore',
    workloadPreference: 'Full-time',
    constraints: {},
    interests: [],
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi ${studentProfile.name}! ✨ I'm OnTracBot, powered by Google Gemini 2.5 Flash AI. I can help you plan your schedule, fix conflicts, explore career paths, and prepare for advisor meetings with advanced AI insights. What would you like help with today?`,
      timestamp: new Date(),
      suggestions: [
        "Recommend my next semester",
        "Help me choose between two courses",
        "What courses align with my career goals?",
        "Prepare me for my advisor meeting"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [geminiThinking, setGeminiThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Use timeout to ensure DOM has updated before scrolling
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [messages]);

  const quickActions = [
    { icon: Calendar, label: "Plan My Semester", color: "bg-blue-500" },
    { icon: AlertTriangle, label: "Fix Conflicts", color: "bg-orange-500" },
    { icon: TrendingUp, label: "Career Guidance", color: "bg-green-500" },
    { icon: BookOpen, label: "Course Suggestions", color: "bg-purple-500" },
  ];

  const handleSendMessage = async (content?: string) => {
    const messageContent = content || inputValue.trim();
    if (!messageContent) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setGeminiThinking(true);

    // Build conversation history for context
    const conversationHistory = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    try {
      // Call Gemini AI for response
      const geminiResponse = await GeminiService.generateChatResponse(
        messageContent,
        studentProfile,
        conversationHistory
      );

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: geminiResponse.response,
        timestamp: new Date(),
        suggestions: geminiResponse.suggestions,
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
      setGeminiThinking(false);
    } catch (error) {
      console.error('Gemini chat error:', error);
      
      // Check if it's a rate limit error
      const errorMessage = error instanceof Error ? error.message : String(error);
      const isRateLimit = errorMessage.includes('429') || errorMessage.includes('Resource exhausted');
      
      // Fallback to rule-based response
      const fallbackMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: isRateLimit 
          ? "⚠️ I've reached my rate limit temporarily due to high usage. Don't worry - the app still works!\n\nI can help you with:\n• Course planning and scheduling\n• Checking prerequisites\n• Understanding graduation requirements\n• Academic advice based on your profile\n\nPlease wait a moment and try again, or I can provide rule-based assistance right now. What would you like to explore?"
          : "I'm having a bit of trouble connecting to my AI brain right now. Could you try rephrasing your question? I'm here to help with course planning, schedule conflicts, career guidance, and advisor preparation!",
        timestamp: new Date(),
        suggestions: isRateLimit 
          ? ["View my course options", "Check prerequisites", "See my progress"]
          : ["Plan my semester", "Course recommendations", "Career advice"],
      };
      
      setMessages(prev => [...prev, fallbackMessage]);
      setIsTyping(false);
      setGeminiThinking(false);
    }
  };

  const generateResponse = (userMessage: string, detectedIntent: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('plan') && (lowerMessage.includes('semester') || lowerMessage.includes('schedule'))) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'd be happy to help plan your Spring 2026 semester! Based on your progress and prerequisites, here's my recommendation:\n\n📚 **Recommended Courses (12 credits):**\n• CS 310 - Data Structures (3 cr) - Critical prerequisite\n• MATH 240 - Linear Algebra (3 cr) - Needed for ML courses\n• CS 250 - Computer Organization (3 cr) - Core requirement\n• ENGL 202 - Technical Writing (3 cr) - GE requirement\n\n✅ **Why this works:**\n• Balances 2 hard courses with 2 medium courses\n• Meets your 12-credit goal\n• No time conflicts\n• Opens up 3 senior-level courses\n• Fits your work schedule (M/W/F free mornings)\n\nWould you like me to add this schedule to your planner?",
        timestamp: new Date(),
        suggestions: ["Add to my planner", "Show alternatives", "Adjust for 15 credits"]
      };
    }

    if (lowerMessage.includes('graduation') && lowerMessage.includes('change')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Your graduation date changed from **Fall 2026** to **Spring 2027** due to:\n\n📌 **Main Reasons:**\n1. CS 310 prerequisite not completed yet (blocks 3 senior courses)\n2. Added Data Science minor (+18 credits)\n3. Reduced course load in Fall 2025 from 15 to 12 credits\n\n🎯 **Options to graduate earlier:**\n• Take MATH 240 this summer (saves 1 semester)\n• Increase Fall 2025 to 15 credits\n• Drop the minor (graduates Fall 2026)\n\nWould you like to explore any of these options?",
        timestamp: new Date(),
        suggestions: ["Show summer courses", "Remove minor impact", "Keep current plan"]
      };
    }

    if (lowerMessage.includes('full') || lowerMessage.includes('alternative') || lowerMessage.includes('closed')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I can help you find alternatives! Which course is full?\n\n💡 **General strategies:**\n• Check if the same course is offered at different times\n• Look for equivalent courses from other departments\n• Consider taking it in a different semester\n• Set up a seat availability alert\n\nFor CS courses specifically, I recommend:\n• Joining the waitlist (30% get in)\n• Emailing the professor with your situation\n• Taking a different required course this semester\n\nWhich course are you trying to get into?",
        timestamp: new Date(),
        suggestions: ["CS 310 is full", "Need a GE alternative", "Set up alerts"]
      };
    }

    if (lowerMessage.includes('advisor') || lowerMessage.includes('meeting')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I've prepared some key questions for your advisor meeting:\n\n📋 **Questions to Ask:**\n1. **Registration Priority:** Can I get early registration for CS 310 since it's blocking my senior courses?\n\n2. **Workload Concern:** Is taking 3 hard courses in Fall 2025 advisable with my 20hr/week work schedule?\n\n3. **Career Goals:** Which electives best align with a career in machine learning?\n\n4. **Summer Options:** Are there financial aid options for taking MATH 240 this summer?\n\n5. **Minor Value:** How much does a Data Science minor actually help for ML careers?\n\n📊 **Meeting Summary Package:**\nI've prepared your full academic summary including:\n• Current progress & GPA\n• Upcoming bottleneck courses\n• Graduation timeline scenarios\n• Career interests\n\nWould you like me to email this to your advisor before the meeting?",
        timestamp: new Date(),
        suggestions: ["Email advisor", "Schedule appointment", "See full summary"]
      };
    }

    if (lowerMessage.includes('conflict')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'll help you resolve schedule conflicts! \n\n🔍 **Current Conflicts Detected:**\n• CS 202 and MATH 240 both meet Tu/Th 10:00-11:15am\n\n✅ **Solutions:**\n1. **Move MATH 240** to MWF 9:00-9:50am section (Prof. Chen)\n2. **Move CS 202** to online async section (Prof. Martinez)\n3. **Swap CS 202** to Spring 2026 (recommended - lighter load)\n\n⚡ **My Recommendation:** Option 3\nTaking CS 202 in Spring gives you more time to focus on CS 310, your most important course.\n\nWhat would you like to do?",
        timestamp: new Date(),
        suggestions: ["Apply recommendation", "See all options", "Check Tuesday conflicts"]
      };
    }

    if (lowerMessage.includes('minor') || lowerMessage.includes('career')) {
      return {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Let's explore adding a minor!\n\n🎯 **Best Minors for Computer Science:**\n\n**Data Science Minor** (18 credits, +1 semester)\n✅ High industry demand\n✅ Overlaps with 2 CS electives\n✅ Strong for ML careers\n❌ Adds 1 semester to graduation\n\n**Business Minor** (15 credits, +1 semester)\n✅ Great for tech entrepreneurship\n✅ Improves job prospects\n❌ No course overlap\n\n**Mathematics Minor** (12 credits, same graduation date)\n✅ No extra time needed!\n✅ Helpful for algorithms/theory\n✅ 3 courses already completed\n\nBased on your ML interests, I recommend the **Data Science minor**.\n\nWould you like to see how this affects your plan?",
        timestamp: new Date(),
        suggestions: ["Add Data Science minor", "Compare all minors", "Stay with major only"]
      };
    }

    // Default response
    return {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: "I understand you're asking about: \"" + userMessage + "\"\n\nI can help you with:\n• 📅 Planning your semester schedule\n• 🔄 Fixing course conflicts\n• 🎓 Exploring minors and career paths\n• 📊 Understanding graduation timeline changes\n• 💡 Getting course recommendations\n• 👨‍🏫 Preparing for advisor meetings\n\nCould you provide more details about what you'd like help with?",
      timestamp: new Date(),
      suggestions: ["Plan my next semester", "Fix a conflict", "Explore minors", "Advisor prep"]
    };
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={isFullPage ? "h-[calc(100vh-8rem)] max-h-screen" : "h-full max-h-[80vh]"}>
      <Card className="h-full flex flex-col shadow-lg max-w-full overflow-hidden">
        <CardHeader className="border-b bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 pb-3 px-3 sm:px-4 md:px-6 md:pb-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-md relative">
                <Sparkle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg md:text-xl">
                  OnTracBot
                  <Badge className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
                    Gemini AI
                  </Badge>
                </CardTitle>
                <CardDescription className="hidden sm:block text-xs md:text-sm">Powered by Google Gemini 2.5 Flash</CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>

        {messages.length === 1 && (
          <div className="p-3 sm:p-4 border-b bg-white shrink-0">
            <p className="text-xs sm:text-sm mb-2 md:mb-3">Quick Actions:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="justify-start h-auto py-2 sm:py-2.5 hover:bg-gray-50 text-left"
                  onClick={() => handleSendMessage(action.label)}
                >
                  <div className={`${action.color} rounded p-1 mr-2 shrink-0`}>
                    <action.icon className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-xs truncate">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea className="flex-1 p-2 sm:p-3 md:p-4 bg-gray-50 overflow-y-auto">
            <div className="space-y-2 sm:space-y-3 md:space-y-4 pb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%] ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
                    <div
                      className={`rounded-2xl px-2.5 py-2 sm:px-3 sm:py-2.5 md:px-4 md:py-3 shadow-sm break-words ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gradient-to-r from-white to-purple-50 border-2 border-purple-100'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-purple-100">
                          <Sparkle className="h-3 w-3 text-purple-600" />
                          <span className="text-[10px] text-purple-600">Gemini AI</span>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed break-words overflow-wrap-anywhere">{message.content}</p>
                    </div>
                    {message.suggestions && (
                      <div className="flex flex-wrap gap-1 sm:gap-1.5 md:gap-2 mt-2">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-[10px] sm:text-xs h-6 sm:h-7 bg-white hover:bg-purple-50 border-purple-200 px-2 sm:px-3"
                            onClick={() => handleSendMessage(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                    <p className="text-[10px] sm:text-xs text-gray-500 mt-1 sm:mt-1.5 px-1 sm:px-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Gemini Thinking Indicator */}
              {geminiThinking && (
                <div className="flex justify-start">
                  <div className="max-w-[95%] sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%]">
                    <div className="rounded-2xl px-4 py-3 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
                      <div className="flex items-center gap-3">
                        <Loader2 className="h-4 w-4 text-purple-600 animate-spin" />
                        <div className="flex items-center gap-2">
                          <Sparkle className="h-3 w-3 text-purple-600 animate-pulse" />
                          <span className="text-sm text-purple-700">Gemini AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-sm">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="border-t p-2 sm:p-3 md:p-4 bg-white shrink-0">
            <div className="flex gap-1.5 sm:gap-2 items-center">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 h-9 sm:h-10 md:h-11 text-xs sm:text-sm md:text-base"
              />
              <Button 
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isTyping}
                size="lg"
                className="h-9 sm:h-10 md:h-11 px-3 sm:px-4 md:px-6 shrink-0"
              >
                <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Floating chat button component
interface FloatingChatButtonProps {
  onClick: () => void;
}

export function FloatingChatButton({ onClick }: FloatingChatButtonProps) {
  const [showPulse, setShowPulse] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPulse(false), 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <Button
        onClick={onClick}
        size="lg"
        className="h-12 w-12 md:h-14 md:w-14 rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 relative"
      >
        <MessageSquare className="h-5 w-5 md:h-6 md:w-6" />
        {showPulse && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        )}
      </Button>
    </motion.div>
  );
}
