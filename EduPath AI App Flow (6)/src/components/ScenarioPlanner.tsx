import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { scenarioTemplates } from '../data/mockData';
import { Sparkles, TrendingUp, TrendingDown, Calendar, BookOpen, ArrowRight, RotateCcw, ArrowLeft } from 'lucide-react';

interface ScenarioPlannerProps {
  onBack: () => void;
}

export function ScenarioPlanner({ onBack }: ScenarioPlannerProps) {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [activeScenarios, setActiveScenarios] = useState<string[]>([]);

  const baselineGraduation = 'Spring 2027';
  const baselineCredits = 120;
  const baselineSemesters = 6;

  const scenarioImpacts: Record<string, any> = {
    'add-minor': {
      graduation: 'Fall 2027',
      credits: 138,
      semesters: 7,
      change: 1,
      details: [
        'Adds 18 credits in Mathematics',
        'Requires 1 additional semester',
        'Enhances graduate school applications',
        'Recommended courses: Linear Algebra, Statistics, Applied Math'
      ],
    },
    'change-major': {
      graduation: 'Fall 2027',
      credits: 120,
      semesters: 7,
      change: 1,
      details: [
        'Similar requirements to CS',
        '12 credits from CS count toward Data Science',
        'Need to add: DS 301, DS 401, STAT 200',
        'Better alignment with AI/ML career goals'
      ],
    },
    'summer-classes': {
      graduation: 'Fall 2026',
      credits: 120,
      semesters: 6,
      change: -1,
      details: [
        'Take 6 credits each summer',
        'Graduate 1 semester early',
        'Reduces course load during regular semesters',
        'Additional tuition costs to consider'
      ],
    },
    'internship': {
      graduation: 'Fall 2027',
      credits: 120,
      semesters: 7,
      change: 1,
      details: [
        'Take Spring 2026 semester for internship',
        'Delays graduation by 1 semester',
        'Gain valuable work experience',
        'May count toward elective credits'
      ],
    },
    'part-time': {
      graduation: 'Spring 2029',
      credits: 120,
      semesters: 10,
      change: 4,
      details: [
        '9 credits per semester (3 courses)',
        'More time for work/other commitments',
        'Extends graduation by 4 semesters',
        'May lose full-time student benefits'
      ],
    },
  };

  const activateScenario = (scenarioId: string) => {
    if (!activeScenarios.includes(scenarioId)) {
      setActiveScenarios([...activeScenarios, scenarioId]);
    }
    setSelectedScenario(scenarioId);
  };

  const removeScenario = (scenarioId: string) => {
    setActiveScenarios(activeScenarios.filter(id => id !== scenarioId));
    if (selectedScenario === scenarioId) {
      setSelectedScenario(null);
    }
  };

  const resetAll = () => {
    setActiveScenarios([]);
    setSelectedScenario(null);
  };

  const getCombinedImpact = () => {
    if (activeScenarios.length === 0) return null;
    
    let totalSemesterChange = 0;
    let totalCredits = baselineCredits;
    
    activeScenarios.forEach(id => {
      const impact = scenarioImpacts[id];
      totalSemesterChange += impact.change;
      totalCredits += (impact.credits - baselineCredits);
    });

    return {
      semesters: baselineSemesters + totalSemesterChange,
      credits: totalCredits,
      semesterChange: totalSemesterChange,
    };
  };

  const combinedImpact = getCombinedImpact();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-purple-600" />
            What-If Scenario Planning
          </h1>
          <p className="text-gray-600">Test different academic paths and see their impact</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Baseline vs Active Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current Plan</CardTitle>
            <CardDescription>Your baseline graduation path</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Graduation Date</span>
              <span>{baselineGraduation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Total Credits</span>
              <span>{baselineCredits}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Semesters Remaining</span>
              <span>{baselineSemesters}</span>
            </div>
          </CardContent>
        </Card>

        <Card className={combinedImpact ? 'border-purple-500 bg-purple-50' : ''}>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              With Scenarios
              {activeScenarios.length > 0 && (
                <Badge variant="secondary">{activeScenarios.length} active</Badge>
              )}
            </CardTitle>
            <CardDescription>
              {activeScenarios.length > 0 ? 'Updated projection' : 'No scenarios applied'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {combinedImpact ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Graduation Date</span>
                  <div className="flex items-center gap-2">
                    <span>
                      {combinedImpact.semesterChange > 0 
                        ? `Fall ${2027 + Math.floor(combinedImpact.semesterChange / 2)}`
                        : combinedImpact.semesterChange < 0
                        ? 'Fall 2026'
                        : baselineGraduation}
                    </span>
                    {combinedImpact.semesterChange !== 0 && (
                      combinedImpact.semesterChange > 0 
                        ? <TrendingUp className="h-4 w-4 text-red-600" />
                        : <TrendingDown className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Credits</span>
                  <span>{combinedImpact.credits}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Semesters Remaining</span>
                  <span>{combinedImpact.semesters}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={resetAll}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset All Scenarios
                </Button>
              </>
            ) : (
              <p className="text-gray-500 text-center py-4">Select a scenario to see the impact</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Active Scenarios */}
      {activeScenarios.length > 0 && (
        <Alert className="border-purple-200 bg-purple-50">
          <Sparkles className="h-4 w-4 text-purple-600" />
          <AlertDescription>
            <strong>Active Scenarios:</strong> You're testing {activeScenarios.length} scenario
            {activeScenarios.length > 1 ? 's' : ''}. Changes are combined to show total impact.
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="templates" className="w-full">
        <TabsList>
          <TabsTrigger value="templates">Scenario Templates</TabsTrigger>
          <TabsTrigger value="custom">Custom Scenario</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenarioTemplates.map((scenario) => {
              const isActive = activeScenarios.includes(scenario.id);
              const impact = scenarioImpacts[scenario.id];
              
              return (
                <Card 
                  key={scenario.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isActive ? 'border-purple-500 bg-purple-50' : ''
                  }`}
                  onClick={() => {
                    if (!isActive) {
                      activateScenario(scenario.id);
                    }
                    setSelectedScenario(scenario.id);
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{scenario.name}</CardTitle>
                      {isActive && <Badge>Active</Badge>}
                    </div>
                    <CardDescription>{scenario.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Impact</span>
                        <div className="flex items-center gap-2">
                          {impact.change > 0 && <TrendingUp className="h-4 w-4 text-red-600" />}
                          {impact.change < 0 && <TrendingDown className="h-4 w-4 text-green-600" />}
                          <span className={impact.change > 0 ? 'text-red-600' : impact.change < 0 ? 'text-green-600' : ''}>
                            {impact.change > 0 ? '+' : ''}{impact.change} semesters
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">New Graduation</span>
                        <span>{impact.graduation}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Active Scenarios List */}
          {activeScenarios.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-medium">Active Scenarios</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeScenarios.map((scenarioId) => {
                  const scenario = scenarioTemplates.find(s => s.id === scenarioId);
                  const impact = scenarioImpacts[scenarioId];
                  const isSelected = selectedScenario === scenarioId;

                  if (!scenario) return null;

                  return (
                    <Card 
                      key={scenarioId}
                      className={`cursor-pointer transition-all border-purple-500 bg-purple-50 ${
                        isSelected ? 'ring-2 ring-purple-500' : ''
                      }`}
                      onClick={() => setSelectedScenario(scenarioId)}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{scenario.name}</CardTitle>
                          <Badge>Active</Badge>
                        </div>
                        <CardDescription>{scenario.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">New Graduation</span>
                            <div className="flex items-center gap-2">
                              <span>{impact.graduation}</span>
                              {impact.change > 0 && <TrendingUp className="h-4 w-4 text-red-600" />}
                              {impact.change < 0 && <TrendingDown className="h-4 w-4 text-green-600" />}
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Semester Change</span>
                            <span className={impact.change > 0 ? 'text-red-600' : impact.change < 0 ? 'text-green-600' : ''}>
                              {impact.change > 0 ? '+' : ''}{impact.change}
                            </span>
                          </div>
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeScenario(scenarioId);
                            }}
                          >
                            Remove Scenario
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Scenario Details */}
          {selectedScenario && (
            <Card className="border-purple-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowRight className="h-5 w-5 text-purple-600" />
                  Scenario Impact Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2">Key Changes</h4>
                    <ul className="space-y-2">
                      {scenarioImpacts[selectedScenario].details.map((detail: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-purple-600 mt-2" />
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="mb-3">Impact Summary</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <Calendar className="h-5 w-5 text-gray-600 mb-1" />
                        <p className="text-sm text-gray-600">Timeline</p>
                        <p>{scenarioImpacts[selectedScenario].graduation}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <BookOpen className="h-5 w-5 text-gray-600 mb-1" />
                        <p className="text-sm text-gray-600">Total Credits</p>
                        <p>{scenarioImpacts[selectedScenario].credits}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="custom" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Build Your Own Scenario</CardTitle>
              <CardDescription>
                Create a custom scenario by selecting specific changes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>Custom scenario builder coming soon!</p>
                <p className="text-sm mt-2">
                  You'll be able to mix and match changes to create unique scenarios
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
