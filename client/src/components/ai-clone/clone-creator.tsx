import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { User, Skill, AiClone } from '@/lib/types';
import { currentUser as mockUser, userSkills as mockSkills, aiClone as mockAiClone } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { generateCareerPathProjection } from '@/lib/openai';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function CloneCreator() {
  const [currentRole, setCurrentRole] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [timeframe, setTimeframe] = useState(36); // 3 years in months
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedProjections, setGeneratedProjections] = useState<AiClone['projections'] | null>(null);
  const [generatedSkillGaps, setGeneratedSkillGaps] = useState<any[] | null>(null);
  const { toast } = useToast();

  const { data: user } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  const { data: aiClone } = useQuery<AiClone>({
    queryKey: ['/api/users/1/ai-clone'],
    initialData: mockAiClone,
  });

  const updateAiCloneMutation = useMutation({
    mutationFn: async (data: { currentRole: string; projections: AiClone['projections'] }) => {
      if (aiClone?.id) {
        return apiRequest('PATCH', `/api/ai-clones/${aiClone.id}`, data);
      } else {
        return apiRequest('POST', '/api/ai-clones', {
          userId: user?.id,
          ...data
        });
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your AI Career Clone has been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/users/1/ai-clone'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update your AI Career Clone. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleGenerateProjections = async () => {
    if (!currentRole || !targetRole || !timeframe) {
      toast({
        title: "Missing Information",
        description: "Please provide your current role, target role, and timeframe.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateCareerPathProjection(
        currentRole,
        skills?.map(skill => ({ name: skill.name, proficiency: skill.proficiency })) || [],
        targetRole,
        timeframe
      );
      
      setGeneratedProjections(result.projections);
      setGeneratedSkillGaps(result.skillGaps);
      
      toast({
        title: "Projections Generated",
        description: "Your career projections have been generated successfully.",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate career projections. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveClone = () => {
    if (!currentRole || !generatedProjections) {
      toast({
        title: "Missing Information",
        description: "Please generate career projections before saving.",
        variant: "destructive",
      });
      return;
    }

    updateAiCloneMutation.mutate({
      currentRole,
      projections: generatedProjections
    });
  };

  // Initialize form with existing data if available
  useEffect(() => {
    if (aiClone) {
      setCurrentRole(aiClone.currentRole);
    }
  }, [aiClone]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create or Update Your AI Career Clone</CardTitle>
        <CardDescription>
          Our AI will analyze your skills and create a digital twin to simulate your future career trajectory
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="create">
          <TabsList className="mb-6">
            <TabsTrigger value="create">Create Clone</TabsTrigger>
            <TabsTrigger value="preview">Preview Results</TabsTrigger>
          </TabsList>
          
          <TabsContent value="create" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="currentRole">Current Role</Label>
                  <Input
                    id="currentRole"
                    placeholder="e.g., Junior Developer"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="targetRole">Target Role</Label>
                  <Input
                    id="targetRole"
                    placeholder="e.g., Technical Lead"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label>Timeframe</Label>
                  <RadioGroup 
                    defaultValue="36" 
                    value={timeframe.toString()}
                    onValueChange={(value) => setTimeframe(parseInt(value))}
                    className="flex flex-col space-y-1 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="24" id="timeframe-24" />
                      <Label htmlFor="timeframe-24">2 Years</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="36" id="timeframe-36" />
                      <Label htmlFor="timeframe-36">3 Years</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="60" id="timeframe-60" />
                      <Label htmlFor="timeframe-60">5 Years</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              
              <div className="space-y-4">
                <Label>Your Current Skills</Label>
                <div className="border border-gray-200 rounded-lg p-4 max-h-[250px] overflow-y-auto">
                  <div className="space-y-3">
                    {skills?.map((skill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                            {skill.category}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 bg-primary rounded-full" 
                              style={{ width: `${skill.proficiency}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-xs font-mono">{skill.proficiency}%</span>
                        </div>
                      </div>
                    ))}
                    
                    {!skills?.length && (
                      <div className="text-center p-4 text-gray-500">
                        No skills added yet. Add skills to improve your AI clone accuracy.
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h3 className="font-medium mb-2">AI Clone Accuracy</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Your AI clone is based on your current skills and career goals. The more information you provide, the more accurate your career projections will be.
                  </p>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-primary rounded-full" 
                        style={{ width: `${skills?.length && skills.length > 2 ? 75 : 45}%` }}
                      ></div>
                    </div>
                    <span className="ml-2 text-xs font-medium">
                      {skills?.length && skills.length > 2 ? 'Good' : 'Basic'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-4 flex justify-end">
              <Button 
                className="bg-primary"
                onClick={handleGenerateProjections}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin mr-2">↻</span> Generating...
                  </>
                ) : (
                  <>
                    <i className="ri-ai-generate mr-1"></i> Generate Career Projections
                  </>
                )}
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="preview">
            {!generatedProjections ? (
              <div className="text-center p-8">
                <div className="text-4xl text-gray-300 mb-4">
                  <i className="ri-robot-line"></i>
                </div>
                <h3 className="text-lg font-semibold mb-2">No Projections Generated Yet</h3>
                <p className="text-gray-600 mb-4">
                  Fill in your career details and generate projections to see them here
                </p>
                <Button 
                  variant="outline"
                  onClick={() => document.querySelector('[value="create"]')?.dispatchEvent(new Event('click'))}
                >
                  Go to Create Clone
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-gradient-to-b from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20">
                  <h3 className="font-semibold text-xl mb-4">Career Trajectory Preview</h3>
                  
                  <div className="relative h-24 mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-1 bg-gray-200"></div>
                    </div>
                    
                    <div className="absolute inset-0 flex justify-between items-center">
                      <div className="z-10 flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mb-1">
                          <i className="ri-user-line"></i>
                        </div>
                        <span className="text-xs bg-white px-2 py-1 rounded-full shadow-sm">{currentRole}</span>
                      </div>
                      
                      {generatedProjections.map((projection, index) => (
                        <div key={index} className="z-10 flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center mb-1">
                            <span>+{projection.years}</span>
                          </div>
                          <span className="text-xs bg-white px-2 py-1 rounded-full shadow-sm">{projection.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {generatedProjections.map((projection, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                        <h4 className="font-medium mb-2">
                          In {projection.years} {projection.years === 1 ? 'year' : 'years'}: {projection.role}
                        </h4>
                        <div className="space-y-2">
                          {projection.skills.map((skill, skillIndex) => (
                            <div key={skillIndex}>
                              <div className="flex justify-between text-sm">
                                <span>{skill.name}</span>
                                <span className="font-mono">{skill.level}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1">
                                <div 
                                  className="h-1.5 bg-secondary rounded-full" 
                                  style={{ width: `${skill.level}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {generatedSkillGaps && (
                  <div className="bg-gradient-to-b from-secondary/10 to-secondary/5 rounded-xl p-6 border border-secondary/20">
                    <h3 className="font-semibold text-xl mb-4">Skill Gaps to Address</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {generatedSkillGaps.map((gap, index) => (
                        <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium">{gap.name}</h4>
                            <Badge className={gap.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-secondary'}>
                              {gap.priority} Priority
                            </Badge>
                          </div>
                          
                          <div className="mb-2">
                            <div className="flex justify-between text-xs mb-1">
                              <span>Current: {gap.currentLevel}%</span>
                              <span>Target: {gap.targetLevel}%</span>
                            </div>
                            <div className="h-2 w-full bg-gray-200 rounded-full">
                              <div 
                                className={`h-2 rounded-full ${gap.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-secondary'}`}
                                style={{ width: `${gap.currentLevel}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div>
                            <h5 className="text-sm font-medium mb-1">Suggested Actions:</h5>
                            <ul className="text-sm space-y-1">
                              {gap.actions.map((action: string, actionIndex: number) => (
                                <li key={actionIndex} className="flex items-start">
                                  <i className="ri-arrow-right-s-line text-gray-500 mt-0.5 mr-1"></i>
                                  <span className="text-gray-700">{action}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end">
                  <Button 
                    className="bg-primary"
                    onClick={handleSaveClone}
                    disabled={updateAiCloneMutation.isPending}
                  >
                    {updateAiCloneMutation.isPending ? (
                      <>
                        <span className="animate-spin mr-2">↻</span> Saving...
                      </>
                    ) : (
                      <>
                        <i className="ri-save-line mr-1"></i> Save AI Clone
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <div className="text-sm text-gray-500">
          <i className="ri-information-line mr-1"></i> Your AI Clone uses advanced machine learning to predict your career trajectory
        </div>
        <Button variant="outline" size="sm">
          <i className="ri-question-line mr-1"></i> How it works
        </Button>
      </CardFooter>
    </Card>
  );
}
