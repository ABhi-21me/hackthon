import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CareerPath, Skill, Achievement } from '@/lib/types';
import { careerPath as mockCareerPath, userSkills as mockSkills, achievements as mockAchievements } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PathVisualization from '@/components/career-paths/path-visualization';
import SkillGapCard from '@/components/shared/skill-gap-card';

export default function CareerPaths() {
  const [activeTab, setActiveTab] = useState('visualization');
  const [timeframe, setTimeframe] = useState<number>(36); // In months

  const { data: careerPath } = useQuery<CareerPath>({
    queryKey: ['/api/users/1/career-path'],
    initialData: mockCareerPath,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  const { data: achievements } = useQuery<Achievement[]>({
    queryKey: ['/api/users/1/achievements'],
    initialData: mockAchievements,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold font-poppins">Career Paths</h1>
          <p className="text-gray-600 mt-1">
            From {careerPath?.currentRole} to {careerPath?.targetRole}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center">
          <Select
            value={timeframe.toString()}
            onValueChange={(value) => setTimeframe(parseInt(value))}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12">1 Year</SelectItem>
              <SelectItem value="24">2 Years</SelectItem>
              <SelectItem value="36">3 Years</SelectItem>
              <SelectItem value="60">5 Years</SelectItem>
            </SelectContent>
          </Select>
          <Button className="ml-4 bg-primary">
            <i className="ri-share-line mr-1"></i> Share Path
          </Button>
        </div>
      </div>

      <Tabs defaultValue="visualization" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full mb-6">
          <TabsTrigger value="visualization">Path Visualization</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="skills">Skills & Requirements</TabsTrigger>
          <TabsTrigger value="create">Create/Edit Path</TabsTrigger>
        </TabsList>
        
        <TabsContent value="visualization">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Your Career Trajectory</CardTitle>
              <CardDescription>
                Visualizing your journey from {careerPath?.currentRole} to {careerPath?.targetRole} over {timeframe/12} years
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PathVisualization careerPath={careerPath} timeframe={timeframe} />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Skills Required</CardTitle>
                <CardDescription>Critical skills to develop for your target role</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {careerPath?.skillGaps.map((skillGap, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium">{skillGap.name}</div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          skillGap.priority === 'High' 
                            ? 'bg-[#FF6B6B]/10 text-[#FF6B6B]' 
                            : 'bg-[#1ED760]/10 text-[#1ED760]'
                        }`}>
                          {skillGap.priority} Priority
                        </span>
                      </div>
                      <div className="flex items-center mb-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              skillGap.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-[#1ED760]'
                            }`}
                            style={{ width: `${skillGap.currentLevel}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 text-xs font-mono text-gray-500">{skillGap.currentLevel}%</span>
                      </div>
                      <div className="text-xs text-gray-600">Target level: {skillGap.targetLevel}%</div>
                      <div className="mt-2 text-xs text-gray-600 font-medium">Suggested actions:</div>
                      <ul className="text-xs text-gray-600 list-disc list-inside ml-1 mt-1">
                        {skillGap.actions.map((action, actionIndex) => (
                          <li key={actionIndex}>{action}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Learning Recommendations</CardTitle>
                <CardDescription>Resources to help you reach your career goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {careerPath?.skillGaps.map((skillGap, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium mb-2">{skillGap.name}</h3>
                      <div className="space-y-3">
                        <div className="bg-primary/5 p-3 rounded-lg border border-primary/20">
                          <div className="flex justify-between">
                            <div className="font-medium text-sm">{skillGap.name} Fundamentals</div>
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Course</span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1">
                            Comprehensive introduction to {skillGap.name} concepts
                          </p>
                          <Button variant="link" className="text-xs p-0 h-auto mt-1">View Course</Button>
                        </div>
                        
                        <div className="bg-[#1ED760]/5 p-3 rounded-lg border border-[#1ED760]/20">
                          <div className="flex justify-between">
                            <div className="font-medium text-sm">{skillGap.name} in Practice</div>
                            <span className="text-xs bg-[#1ED760]/10 text-[#1ED760] px-2 py-0.5 rounded-full">Workshop</span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1">
                            Hands-on workshop to apply {skillGap.name} in real situations
                          </p>
                          <Button variant="link" className="text-xs p-0 h-auto mt-1">Join Workshop</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="milestones">
          <Card>
            <CardHeader>
              <CardTitle>Career Milestones</CardTitle>
              <CardDescription>Key steps in your career progression journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute top-0 bottom-0 left-6 ml-px w-0.5 bg-gray-200"></div>
                <div className="space-y-8">
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-0 bg-primary rounded-full h-12 w-12 flex items-center justify-center text-white">
                      <i className="ri-user-line text-xl"></i>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                      <h3 className="font-medium text-lg">{careerPath?.currentRole}</h3>
                      <p className="text-gray-600 text-sm mt-1">Current Position</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {skills?.slice(0, 3).map((skill) => (
                          <span key={skill.id} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                            {skill.name}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3">
                        <div className="text-xs text-gray-600">
                          <i className="ri-time-line mr-1"></i> Present
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {careerPath?.milestones.map((milestone, index) => (
                    <div key={index} className="relative pl-8">
                      <div className={`absolute left-0 top-0 rounded-full h-12 w-12 flex items-center justify-center text-white ${
                        index === careerPath.milestones.length - 1
                          ? 'bg-[#FF6B6B]'
                          : 'bg-[#1ED760]'
                      }`}>
                        <i className={`${
                          index === careerPath.milestones.length - 1
                            ? 'ri-flag-line'
                            : 'ri-road-map-line'
                        } text-xl`}></i>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="font-medium text-lg">{milestone.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{milestone.description}</p>
                        
                        <div className="mt-3">
                          {/* Required achievements */}
                          <h4 className="text-sm font-medium mb-2">Key Achievements Needed</h4>
                          <div className="space-y-2">
                            {index === 0 ? (
                              <>
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                                    <i className="ri-award-line text-gray-500"></i>
                                  </div>
                                  <div>
                                    <div className="text-sm">Lead a small team project</div>
                                    <div className="text-xs text-gray-500">Demonstrates leadership ability</div>
                                  </div>
                                </div>
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                                    <i className="ri-code-box-line text-gray-500"></i>
                                  </div>
                                  <div>
                                    <div className="text-sm">Complete 3 advanced projects</div>
                                    <div className="text-xs text-gray-500">Shows technical expertise</div>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                                    <i className="ri-team-line text-gray-500"></i>
                                  </div>
                                  <div>
                                    <div className="text-sm">Manage a development team</div>
                                    <div className="text-xs text-gray-500">Demonstrates people management</div>
                                  </div>
                                </div>
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                                    <i className="ri-presentation-line text-gray-500"></i>
                                  </div>
                                  <div>
                                    <div className="text-sm">Lead architecture decisions</div>
                                    <div className="text-xs text-gray-500">Shows technical leadership</div>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <div className="text-xs text-gray-600">
                            <i className="ri-time-line mr-1"></i> Estimated: {milestone.estimatedTimeToReach/12} {milestone.estimatedTimeToReach/12 === 1 ? 'year' : 'years'} from now
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="skills">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Current Skills</CardTitle>
                  <CardDescription>Your existing skills and proficiency levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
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
                        {skill.isVerified && (
                          <div className="text-xs text-[#1ED760] mt-1">
                            <i className="ri-checkbox-circle-line mr-1"></i> Verified
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full mt-6" variant="outline">
                    Add New Skill
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Recent Achievements</CardTitle>
                  <CardDescription>Progress towards your career goals</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {achievements?.map((achievement) => (
                      <div key={achievement.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <i className={`${achievement.icon} text-primary text-xl`}></i>
                        </div>
                        <div className="ml-4">
                          <h4 className="font-medium text-sm">{achievement.name}</h4>
                          <p className="text-xs text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:col-span-2">
              <Card className="mb-6">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Skill Gap Analysis</CardTitle>
                    <CardDescription>Areas to focus on to reach your target role</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <i className="ri-download-line mr-1"></i> Export Analysis
                  </Button>
                </CardHeader>
                <CardContent>
                  <SkillGapCard 
                    skillGaps={careerPath?.skillGaps}
                    userSkills={skills || []}
                    detailed={true}
                  />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Target Role Requirements</CardTitle>
                  <CardDescription>What you need to become a {careerPath?.targetRole}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium mb-3">Technical Requirements</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start">
                          <i className="ri-checkbox-circle-line text-[#1ED760] mt-0.5 mr-2"></i>
                          <span>Advanced knowledge of software design patterns</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-checkbox-circle-line text-[#1ED760] mt-0.5 mr-2"></i>
                          <span>Experience with system architecture</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-close-circle-line text-[#FF6B6B] mt-0.5 mr-2"></i>
                          <span>Leadership of technical initiatives</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-close-circle-line text-[#FF6B6B] mt-0.5 mr-2"></i>
                          <span>DevOps and CI/CD pipeline management</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-3">Soft Skills & Experience</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start">
                          <i className="ri-checkbox-circle-line text-[#1ED760] mt-0.5 mr-2"></i>
                          <span>Clear communication of technical concepts</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-close-circle-line text-[#FF6B6B] mt-0.5 mr-2"></i>
                          <span>Team leadership experience</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-close-circle-line text-[#FF6B6B] mt-0.5 mr-2"></i>
                          <span>Project management and delegation</span>
                        </li>
                        <li className="flex items-start">
                          <i className="ri-close-circle-line text-[#FF6B6B] mt-0.5 mr-2"></i>
                          <span>Strategic decision making</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <h3 className="font-medium mb-3">AI Career Advice</h3>
                    <p className="text-sm text-gray-600">
                      To reach your goal of becoming a {careerPath?.targetRole}, focus first on developing your team leadership skills by taking on small leadership roles in your current position. Also, start contributing to architecture decisions to build your technical leadership credentials. These steps will help bridge the most critical gaps in your profile.
                    </p>
                    <Button className="mt-4" variant="outline">
                      <i className="ri-chat-1-line mr-1"></i> Get Detailed Advice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="create">
          <Card>
            <CardHeader>
              <CardTitle>Create or Edit Career Path</CardTitle>
              <CardDescription>Define your career goals and progression plan</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentRole">Current Role</Label>
                    <Input 
                      id="currentRole" 
                      placeholder="e.g., Junior Developer"
                      defaultValue={careerPath?.currentRole}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="targetRole">Target Role</Label>
                    <Input 
                      id="targetRole" 
                      placeholder="e.g., Technical Lead"
                      defaultValue={careerPath?.targetRole}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timeframe">Timeframe (in years)</Label>
                  <Select defaultValue={(careerPath?.timeframe / 12).toString()}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 year</SelectItem>
                      <SelectItem value="2">2 years</SelectItem>
                      <SelectItem value="3">3 years</SelectItem>
                      <SelectItem value="5">5 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Milestones</Label>
                  {careerPath?.milestones.map((milestone, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-4">
                      <div className="flex justify-between">
                        <h3 className="font-medium">Milestone {index + 1}</h3>
                        <Button variant="ghost" size="sm">
                          <i className="ri-delete-bin-line text-gray-500"></i>
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`milestone-${index}-title`}>Title</Label>
                        <Input 
                          id={`milestone-${index}-title`} 
                          defaultValue={milestone.title}
                          placeholder="e.g., Senior Developer"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`milestone-${index}-description`}>Description</Label>
                        <Textarea 
                          id={`milestone-${index}-description`} 
                          defaultValue={milestone.description}
                          placeholder="Description of this career milestone"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`milestone-${index}-timeframe`}>Estimated Time to Reach (months)</Label>
                        <Input 
                          id={`milestone-${index}-timeframe`} 
                          type="number"
                          defaultValue={milestone.estimatedTimeToReach}
                        />
                      </div>
                    </div>
                  ))}
                  
                  <Button variant="outline" className="w-full">
                    <i className="ri-add-line mr-1"></i> Add Milestone
                  </Button>
                </div>
                
                <div className="pt-4 flex justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-primary">Save Career Path</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
