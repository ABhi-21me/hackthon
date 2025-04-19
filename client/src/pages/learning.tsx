import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { User, Skill, CareerPath } from '@/lib/types';
import { currentUser as mockUser, userSkills as mockSkills, careerPath as mockCareerPath } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import ChatInterface from '@/components/shared/chat-interface';

export default function Learning() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const { data: user } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  const { data: careerPath } = useQuery<CareerPath>({
    queryKey: ['/api/users/1/career-path'],
    initialData: mockCareerPath,
  });

  const skillGaps = careerPath?.skillGaps || [];

  // Mock learning resources based on skills
  const learningResources = [
    {
      id: 1,
      title: "Team Leadership Fundamentals",
      type: "Course",
      provider: "Leadership Academy",
      duration: "6 hours",
      skill: "Team Leadership",
      difficulty: "Intermediate",
      completion: 25,
      image: "https://via.placeholder.com/300x200"
    },
    {
      id: 2,
      title: "System Architecture Patterns",
      type: "Tutorial Series",
      provider: "Tech Learning",
      duration: "8 hours",
      skill: "System Architecture",
      difficulty: "Advanced",
      completion: 10,
      image: "https://via.placeholder.com/300x200"
    },
    {
      id: 3,
      title: "React Advanced Concepts",
      type: "Workshop",
      provider: "Frontend Masters",
      duration: "4 hours",
      skill: "React",
      difficulty: "Advanced",
      completion: 75,
      image: "https://via.placeholder.com/300x200"
    },
    {
      id: 4,
      title: "TypeScript Deep Dive",
      type: "Course",
      provider: "Code Academy",
      duration: "5 hours",
      skill: "TypeScript",
      difficulty: "Intermediate",
      completion: 40,
      image: "https://via.placeholder.com/300x200"
    },
    {
      id: 5,
      title: "Node.js Performance Optimization",
      type: "Workshop",
      provider: "Backend Institute",
      duration: "3 hours",
      skill: "Node.js",
      difficulty: "Advanced",
      completion: 0,
      image: "https://via.placeholder.com/300x200"
    }
  ];

  // Filter resources based on search term and selected skill
  const filteredResources = learningResources.filter(resource => {
    const matchesSearch = searchTerm === '' || 
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.skill.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesSkill = selectedSkill === null || resource.skill === selectedSkill;
    
    return matchesSearch && matchesSkill;
  });

  // Generate a recommended learning path from skill gaps
  const generateLearningPath = () => {
    return skillGaps.map(gap => {
      const relatedResources = learningResources.filter(r => r.skill === gap.name);
      return {
        skill: gap.name,
        priority: gap.priority,
        currentLevel: gap.currentLevel,
        targetLevel: gap.targetLevel,
        resources: relatedResources
      };
    });
  };

  const learningPath = generateLearningPath();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold font-poppins">Learning Hub</h1>
          <p className="text-gray-600 mt-1">Personalized resources to help you reach your career goals</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button className="bg-primary">
            <i className="ri-rocket-line mr-1"></i> AI Learning Coach
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Weekly Learning Progress</CardTitle>
            <CardDescription>Track your development across key skills</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-6">
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="text-sm text-gray-500">Weekly Goal</div>
                <div className="text-2xl font-medium">20 <span className="text-sm font-normal">hours</span></div>
              </div>
              
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="text-sm text-gray-500">Completed</div>
                <div className="text-2xl font-medium">13 <span className="text-sm font-normal">hours</span></div>
              </div>
              
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="text-sm text-gray-500">Streak</div>
                <div className="text-2xl font-medium">7 <span className="text-sm font-normal">days</span></div>
              </div>
              
              <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="text-sm text-gray-500">Career Points</div>
                <div className="text-2xl font-medium text-primary">350</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Overall Progress</div>
                  <div className="text-sm text-gray-500">65% of weekly goal</div>
                </div>
                <Progress value={65} className="h-2" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills?.map(skill => (
                  <div key={skill.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-medium">{skill.name}</div>
                      <div className="text-xs bg-gray-200 px-2 py-0.5 rounded-full">{skill.category}</div>
                    </div>
                    <div className="flex items-center mb-1">
                      <div className="text-xs text-gray-500 mr-2">This week:</div>
                      <Progress value={Math.random() * 100} className="h-1.5 flex-grow" />
                      <div className="text-xs font-mono ml-2">{Math.floor(Math.random() * 5)} h</div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Current level: {skill.proficiency}%</span>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-xs text-primary"
                        onClick={() => setSelectedSkill(skill.name)}
                      >
                        Find resources
                      </Button>
                    </div>
                  </div>
                ))}
                
                {skillGaps.filter(gap => !skills?.some(s => s.name === gap.name)).map((gap, index) => (
                  <div key={index} className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-medium">{gap.name}</div>
                      <div className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">To learn</div>
                    </div>
                    <div className="flex items-center mb-1">
                      <div className="text-xs text-gray-500 mr-2">Progress:</div>
                      <Progress value={gap.currentLevel} className="h-1.5 flex-grow" />
                      <div className="text-xs font-mono ml-2">{gap.currentLevel}%</div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Target: {gap.targetLevel}%</span>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-xs text-primary"
                        onClick={() => setSelectedSkill(gap.name)}
                      >
                        Start learning
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Learning Assistant</CardTitle>
            <CardDescription>Get help with your learning journey</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="px-4">
              <ChatInterface 
                userId={1}
                placeholder="Ask about learning resources..."
                presetMessages={[
                  "Recommend resources for System Architecture",
                  "How can I improve my leadership skills?",
                  "Create a learning plan for becoming a Technical Lead"
                ]}
                simplified={true}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="resources">
        <TabsList className="mb-6">
          <TabsTrigger value="resources">Learning Resources</TabsTrigger>
          <TabsTrigger value="path">Personalized Path</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>
        
        <TabsContent value="resources">
          <div className="mb-6 flex flex-col md:flex-row justify-between gap-4">
            <div className="flex-grow">
              <Input 
                placeholder="Search courses, workshops, and tutorials..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant={selectedSkill === null ? "default" : "outline"} 
                size="sm"
                onClick={() => setSelectedSkill(null)}
                className={selectedSkill === null ? "bg-primary" : ""}
              >
                All Skills
              </Button>
              {skills?.map(skill => (
                <Button 
                  key={skill.id}
                  variant={selectedSkill === skill.name ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setSelectedSkill(skill.name)}
                  className={selectedSkill === skill.name ? "bg-primary" : ""}
                >
                  {skill.name}
                </Button>
              ))}
              {skillGaps.filter(gap => !skills?.some(s => s.name === gap.name)).map((gap, index) => (
                <Button 
                  key={`gap-${index}`}
                  variant={selectedSkill === gap.name ? "default" : "outline"} 
                  size="sm"
                  onClick={() => setSelectedSkill(gap.name)}
                  className={selectedSkill === gap.name ? "bg-primary" : ""}
                >
                  {gap.name}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.length === 0 ? (
              <div className="col-span-full p-8 text-center bg-white rounded-lg border border-gray-200">
                <div className="text-4xl text-gray-300 mb-4">
                  <i className="ri-search-line"></i>
                </div>
                <h3 className="text-lg font-semibold mb-2">No resources found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
                <Button onClick={() => {
                  setSearchTerm('');
                  setSelectedSkill(null);
                }}>
                  Clear Filters
                </Button>
              </div>
            ) : (
              filteredResources.map(resource => (
                <Card key={resource.id} className="overflow-hidden">
                  <div className="aspect-video bg-gray-100 flex items-center justify-center">
                    <i className="ri-book-open-line text-4xl text-gray-400"></i>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={`${
                        resource.type === 'Course' ? 'bg-primary' :
                        resource.type === 'Workshop' ? 'bg-[#1ED760]' : 'bg-[#FF6B6B]'
                      }`}>
                        {resource.type}
                      </Badge>
                      <div className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                        {resource.duration}
                      </div>
                    </div>
                    <h3 className="font-semibold mb-1">{resource.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">By {resource.provider}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="outline" className="bg-gray-50">
                        {resource.skill}
                      </Badge>
                      <Badge variant="outline" className="bg-gray-50">
                        {resource.difficulty}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Progress</span>
                        <span>{resource.completion}%</span>
                      </div>
                      <Progress value={resource.completion} className="h-1.5" />
                    </div>
                  </CardContent>
                  <CardFooter className="px-4 py-3 border-t flex justify-between">
                    <Button variant="link" className="p-0 h-auto">View Details</Button>
                    <Button>
                      {resource.completion > 0 ? "Continue" : "Start Learning"}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="path">
          <Card>
            <CardHeader>
              <CardTitle>Your Learning Path to {careerPath?.targetRole}</CardTitle>
              <CardDescription>
                Personalized roadmap to help you acquire the skills needed for your target role
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="relative pb-12">
                  <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-200"></div>
                  {learningPath.map((path, index) => (
                    <div key={index} className="relative mb-8">
                      <div className="flex">
                        <div className={`h-12 w-12 rounded-full ${
                          path.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-[#1ED760]'
                        } text-white flex items-center justify-center z-10`}>
                          <i className="ri-road-map-line text-xl"></i>
                        </div>
                        <div className="ml-4 flex-grow">
                          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-3">
                              <h3 className="font-semibold">{path.skill}</h3>
                              <Badge className={path.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-[#1ED760]'}>
                                {path.priority} Priority
                              </Badge>
                            </div>
                            
                            <div className="mb-4">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Current: {path.currentLevel}%</span>
                                <span>Target: {path.targetLevel}%</span>
                              </div>
                              <div className="h-2 w-full bg-gray-200 rounded-full">
                                <div 
                                  className={`h-2 rounded-full ${
                                    path.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-[#1ED760]'
                                  }`}
                                  style={{ width: `${path.currentLevel}%` }}
                                ></div>
                              </div>
                            </div>
                            
                            <h4 className="font-medium text-sm mb-2">Recommended Resources:</h4>
                            {path.resources.length > 0 ? (
                              <div className="space-y-2">
                                {path.resources.map((resource, resIndex) => (
                                  <div key={resIndex} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                                    <div>
                                      <div className="font-medium text-sm">{resource.title}</div>
                                      <div className="text-xs text-gray-500">{resource.provider} • {resource.duration}</div>
                                    </div>
                                    <Button size="sm">Start</Button>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                                <i className="ri-information-line mr-1"></i>
                                No specific resources available for this skill yet. Check back soon!
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button className="bg-primary">
                  <i className="ri-download-line mr-1"></i> Download Full Learning Plan
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="certificates">
          <Card className="p-8 text-center">
            <div className="text-4xl text-gray-300 mb-4">
              <i className="ri-award-line"></i>
            </div>
            <CardTitle className="mb-2">No Certificates Yet</CardTitle>
            <CardDescription>
              Complete courses and earn certificates to showcase your skills
            </CardDescription>
            <Button className="mt-4">
              Explore Certification Courses
            </Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
