import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AiClone, Skill, User } from '@/lib/types';
import { aiClone as mockAiClone, userSkills as mockSkills, currentUser as mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CloneCreator from '@/components/ai-clone/clone-creator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

export default function AiClonePage() {
  const [activeTab, setActiveTab] = useState("overview");

  const { data: aiClone } = useQuery<AiClone>({
    queryKey: ['/api/users/1/ai-clone'],
    initialData: mockAiClone,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  const { data: user } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold font-poppins">AI Career Clone</h1>
          <p className="text-gray-600 mt-1">Your digital twin for exploring future career possibilities</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 px-3 py-1">
            <i className="ri-time-line mr-1"></i> 
            Last updated: {aiClone?.lastUpdated 
              ? formatDistanceToNow(new Date(aiClone.lastUpdated), { addSuffix: true }) 
              : 'Never'}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="future-you">Future You</TabsTrigger>
          <TabsTrigger value="skill-projections">Skill Projections</TabsTrigger>
          <TabsTrigger value="create-clone">Create/Update Clone</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your AI Career Twin</CardTitle>
              <CardDescription>
                Our AI has analyzed your skills, experience, and career goals to create a digital twin that can project your career trajectory.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/3 bg-primary/5 p-6 rounded-lg border border-primary/20">
                  <h3 className="text-lg font-semibold mb-4">Current Profile</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500">Current Role</span>
                      <p className="font-medium">{aiClone?.currentRole}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Top Skills</span>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {skills?.slice(0, 3).map((skill) => (
                          <Badge key={skill.id} variant="secondary">
                            {skill.name} ({skill.proficiency}%)
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Experience Level</span>
                      <div className="mt-1 h-2 w-full bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-primary rounded-full" 
                          style={{ width: `${user?.level && user.level * 10}%` }}
                        ></div>
                      </div>
                      <div className="mt-1 text-xs">Level {user?.level}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold mb-4">Career Projections</h3>
                  <div className="relative h-24 mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-1 bg-gray-200"></div>
                    </div>
                    
                    <div className="absolute inset-0 flex justify-between items-center">
                      <div className="z-10 flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mb-1">
                          <i className="ri-user-line"></i>
                        </div>
                        <span className="text-xs bg-white px-2 py-1 rounded-full shadow-sm">Now</span>
                      </div>
                      
                      {aiClone?.projections.map((projection, index) => (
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
                    {aiClone?.projections.map((projection, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="future-you">
          <Card>
            <CardHeader>
              <CardTitle>Future You Simulation</CardTitle>
              <CardDescription>
                Explore what your career could look like at different points in the future.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Current */}
                <div className="bg-gradient-to-b from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold">Current</h3>
                    <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center">
                      <i className="ri-user-line"></i>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-gray-500">Position</span>
                      <p className="font-medium">{aiClone?.currentRole}</p>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Skills</span>
                      <div className="mt-1 space-y-2">
                        {skills?.slice(0, 3).map((skill) => (
                          <div key={skill.id}>
                            <div className="flex justify-between text-sm">
                              <span>{skill.name}</span>
                              <span className="font-mono">{skill.proficiency}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1">
                              <div 
                                className="h-1.5 bg-primary rounded-full" 
                                style={{ width: `${skill.proficiency}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Estimated Salary Range</span>
                      <p className="font-medium">$60K - $80K</p>
                    </div>
                  </div>
                </div>
                
                {/* Future projections */}
                {aiClone?.projections.map((projection, index) => (
                  <div 
                    key={index} 
                    className={`bg-gradient-to-b ${
                      index === 0 
                        ? 'from-secondary/10 to-secondary/5 border-secondary/20' 
                        : 'from-[#FF6B6B]/10 to-[#FF6B6B]/5 border-[#FF6B6B]/20'
                    } rounded-xl p-6 border`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold">+{projection.years} {projection.years === 1 ? 'Year' : 'Years'}</h3>
                      <div className={`h-10 w-10 rounded-full ${index === 0 ? 'bg-secondary' : 'bg-[#FF6B6B]'} text-white flex items-center justify-center`}>
                        <i className={index === 0 ? "ri-rocket-line" : "ri-award-line"}></i>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <span className="text-sm text-gray-500">Position</span>
                        <p className="font-medium">{projection.role}</p>
                      </div>
                      
                      <div>
                        <span className="text-sm text-gray-500">Key Skills</span>
                        <div className="mt-1 space-y-2">
                          {projection.skills.slice(0, 3).map((skill, skillIndex) => (
                            <div key={skillIndex}>
                              <div className="flex justify-between text-sm">
                                <span>{skill.name}</span>
                                <span className="font-mono">{skill.level}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1">
                                <div 
                                  className={`h-1.5 ${index === 0 ? 'bg-secondary' : 'bg-[#FF6B6B]'} rounded-full`}
                                  style={{ width: `${skill.level}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <span className="text-sm text-gray-500">Estimated Salary Range</span>
                        <p className="font-medium">
                          {index === 0 ? '$90K - $120K' : '$120K - $160K'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="skill-projections">
          <Card>
            <CardHeader>
              <CardTitle>Skill Growth Projections</CardTitle>
              <CardDescription>
                See how your skills are expected to evolve over time based on AI analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Technical Skills Projection</h3>
                  
                  <div className="space-y-6">
                    {skills?.map((skill) => {
                      const futureSkills = aiClone?.projections.map(p => 
                        p.skills.find(s => s.name === skill.name)
                      ).filter(Boolean);
                      
                      return (
                        <div key={skill.id}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                              {skill.category}
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <div>
                              <div className="flex justify-between text-xs">
                                <span>Current</span>
                                <span className="font-mono">{skill.proficiency}%</span>
                              </div>
                              <div className="h-2 w-full bg-gray-200 rounded-full mt-1">
                                <div 
                                  className="h-2 bg-primary rounded-full" 
                                  style={{ width: `${skill.proficiency}%` }}
                                ></div>
                              </div>
                            </div>
                            
                            {futureSkills.map((futureSkill, index) => (
                              futureSkill && (
                                <div key={index}>
                                  <div className="flex justify-between text-xs">
                                    <span>+{aiClone?.projections[index]?.years} {aiClone?.projections[index]?.years === 1 ? 'Year' : 'Years'}</span>
                                    <span className="font-mono">{futureSkill.level}%</span>
                                  </div>
                                  <div className="h-2 w-full bg-gray-200 rounded-full mt-1">
                                    <div 
                                      className={`h-2 ${index === 0 ? 'bg-secondary' : 'bg-[#FF6B6B]'} rounded-full`}
                                      style={{ width: `${futureSkill.level}%` }}
                                    ></div>
                                  </div>
                                </div>
                              )
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold mb-4">New Skills to Acquire</h3>
                  
                  <div className="space-y-4">
                    {/* Projected new skills */}
                    <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                      <h4 className="font-medium text-secondary mb-3">
                        <i className="ri-rocket-line mr-1"></i> Mid-term (2 Years)
                      </h4>
                      
                      <div className="space-y-4">
                        {aiClone?.projections[0]?.skills
                          .filter(s => !skills?.some(skill => skill.name === s.name))
                          .map((skill, index) => (
                            <div key={index}>
                              <div className="flex justify-between mb-1">
                                <span>{skill.name}</span>
                                <span className="font-mono text-xs">{skill.level}%</span>
                              </div>
                              <div className="h-2 w-full bg-gray-200 rounded-full">
                                <div 
                                  className="h-2 bg-secondary rounded-full" 
                                  style={{ width: `${skill.level}%` }}
                                ></div>
                              </div>
                              <div className="mt-1 text-xs text-gray-600">
                                <i className="ri-lightbulb-line mr-1"></i>
                                Take "{skill.name} for Developers" course to gain this skill
                              </div>
                            </div>
                          ))
                        }
                        
                        {aiClone?.projections[0]?.skills
                          .filter(s => !skills?.some(skill => skill.name === s.name))
                          .length === 0 && (
                            <p className="text-sm text-gray-600">
                              No new skills identified for this timeframe. Focus on improving your existing skills.
                            </p>
                          )
                        }
                      </div>
                    </div>
                    
                    <div className="bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 rounded-lg p-4">
                      <h4 className="font-medium text-[#FF6B6B] mb-3">
                        <i className="ri-award-line mr-1"></i> Long-term (5 Years)
                      </h4>
                      
                      <div className="space-y-4">
                        {aiClone?.projections[1]?.skills
                          .filter(s => 
                            !skills?.some(skill => skill.name === s.name) && 
                            !aiClone?.projections[0]?.skills.some(skill => skill.name === s.name)
                          )
                          .map((skill, index) => (
                            <div key={index}>
                              <div className="flex justify-between mb-1">
                                <span>{skill.name}</span>
                                <span className="font-mono text-xs">{skill.level}%</span>
                              </div>
                              <div className="h-2 w-full bg-gray-200 rounded-full">
                                <div 
                                  className="h-2 bg-[#FF6B6B] rounded-full" 
                                  style={{ width: `${skill.level}%` }}
                                ></div>
                              </div>
                              <div className="mt-1 text-xs text-gray-600">
                                <i className="ri-lightbulb-line mr-1"></i>
                                Consider specializing in {skill.name} as you progress
                              </div>
                            </div>
                          ))
                        }
                        
                        {aiClone?.projections[1]?.skills
                          .filter(s => 
                            !skills?.some(skill => skill.name === s.name) && 
                            !aiClone?.projections[0]?.skills.some(skill => skill.name === s.name)
                          )
                          .length === 0 && (
                            <p className="text-sm text-gray-600">
                              No additional skills identified beyond your mid-term goals.
                            </p>
                          )
                        }
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Button className="w-full bg-primary">
                      <i className="ri-download-line mr-1"></i> Download Full Skills Roadmap
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="create-clone">
          <CloneCreator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
