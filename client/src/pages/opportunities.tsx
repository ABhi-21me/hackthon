import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Opportunity, Skill } from '@/lib/types';
import { opportunities as mockOpportunities, userSkills as mockSkills } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import OpportunityCard from '@/components/shared/opportunity-card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import SkillGapCard from '@/components/shared/skill-gap-card';

export default function Opportunities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState<string[]>([]);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 200]);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [showSkillGapDialog, setShowSkillGapDialog] = useState(false);

  const { data: opportunities, isLoading: isLoadingOpportunities } = useQuery<Opportunity[]>({
    queryKey: ['/api/opportunities'],
    initialData: mockOpportunities,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  const filteredOpportunities = opportunities?.filter(opportunity => {
    // Search filter
    const matchesSearch = searchTerm === '' || 
      opportunity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opportunity.company?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opportunity.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    // Location filter
    const matchesLocation = locationFilter.length === 0 ||
      locationFilter.includes(opportunity.location);
      
    // Type filter
    const matchesType = typeFilter.length === 0 ||
      typeFilter.includes(opportunity.type);
      
    // Salary filter - basic implementation
    const minSalary = salaryRange[0] * 1000;
    const maxSalary = salaryRange[1] * 1000;
    let matchesSalary = true;
    
    if (opportunity.salary) {
      const salaryNumbers = opportunity.salary.match(/\d+/g);
      if (salaryNumbers && salaryNumbers.length >= 2) {
        const opportunityMinSalary = parseInt(salaryNumbers[0]) * 1000;
        // Use the average of min and max as the reference point
        matchesSalary = opportunityMinSalary >= minSalary && opportunityMinSalary <= maxSalary;
      }
    }
    
    return matchesSearch && matchesLocation && matchesType && matchesSalary;
  });

  // Extract unique locations and types for filters
  const locations = [...new Set(opportunities?.map(o => o.location) || [])];
  const types = [...new Set(opportunities?.map(o => o.type) || [])];

  const handleLocationFilter = (location: string) => {
    setLocationFilter(prev => 
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    );
  };

  const handleTypeFilter = (type: string) => {
    setTypeFilter(prev => 
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleApply = (id: number) => {
    console.log(`Applying to opportunity ${id}`);
    // Would handle application logic here
  };

  const handleWatchPitch = (id: number) => {
    const opportunity = opportunities?.find(o => o.id === id);
    if (opportunity) {
      setSelectedOpportunity(opportunity);
    }
  };

  const handleViewSkillGap = (id: number) => {
    const opportunity = opportunities?.find(o => o.id === id);
    if (opportunity) {
      setSelectedOpportunity(opportunity);
      setShowSkillGapDialog(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold font-poppins">Career Opportunities</h1>
          <p className="text-gray-600 mt-1">Discover personalized job matches and company video pitches</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button className="bg-primary">
            <i className="ri-filter-3-line mr-1"></i> Saved Searches
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Search & Filter</CardTitle>
            <CardDescription>Refine your opportunity search</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Input
                  placeholder="Search opportunities"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full mb-4"
                />
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Location</h3>
                <div className="space-y-2">
                  {locations.map((location) => (
                    <div key={location} className="flex items-center">
                      <Checkbox
                        id={`location-${location}`}
                        checked={locationFilter.includes(location)}
                        onCheckedChange={() => handleLocationFilter(location)}
                      />
                      <label
                        htmlFor={`location-${location}`}
                        className="ml-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {location}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Job Type</h3>
                <div className="space-y-2">
                  {types.map((type) => (
                    <div key={type} className="flex items-center">
                      <Checkbox
                        id={`type-${type}`}
                        checked={typeFilter.includes(type)}
                        onCheckedChange={() => handleTypeFilter(type)}
                      />
                      <label
                        htmlFor={`type-${type}`}
                        className="ml-2 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Salary Range (K)</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">${salaryRange[0]}K</span>
                  <span className="text-sm">${salaryRange[1]}K</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="10"
                  value={salaryRange[1]}
                  onChange={(e) => setSalaryRange([salaryRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
                />
              </div>
              
              <Button className="w-full" variant="outline">
                Reset Filters
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Opportunities Grid */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="recommended">
            <TabsList className="mb-6">
              <TabsTrigger value="recommended">Recommended</TabsTrigger>
              <TabsTrigger value="newest">Newest</TabsTrigger>
              <TabsTrigger value="highestMatch">Highest Match</TabsTrigger>
            </TabsList>
            
            <TabsContent value="recommended" className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-600">
                  Showing {filteredOpportunities?.length || 0} opportunities
                </p>
                <Button variant="outline" size="sm">
                  <i className="ri-sort-desc-line mr-1"></i> Sort
                </Button>
              </div>
              
              {isLoadingOpportunities ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((n) => (
                    <Card key={n} className="h-64 animate-pulse">
                      <div className="h-28 bg-gray-200"></div>
                      <CardContent className="p-4">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="flex gap-2 mb-4">
                          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                        </div>
                        <div className="flex justify-between">
                          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredOpportunities?.length === 0 ? (
                <Card className="p-8 text-center">
                  <div className="text-4xl text-gray-300 mb-4">
                    <i className="ri-search-line"></i>
                  </div>
                  <CardTitle className="mb-2">No matching opportunities</CardTitle>
                  <CardDescription>
                    Try adjusting your filters to see more results
                  </CardDescription>
                  <Button className="mt-4" onClick={() => {
                    setSearchTerm('');
                    setLocationFilter([]);
                    setTypeFilter([]);
                    setSalaryRange([0, 200]);
                  }}>
                    Clear All Filters
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOpportunities?.map((opportunity) => (
                    <OpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                      onApply={handleApply}
                      onWatchPitch={handleWatchPitch}
                      onViewSkillGap={handleViewSkillGap}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="newest">
              <Card className="p-8 text-center">
                <CardDescription>
                  The newest opportunities will be displayed here
                </CardDescription>
              </Card>
            </TabsContent>
            
            <TabsContent value="highestMatch">
              <Card className="p-8 text-center">
                <CardDescription>
                  Opportunities with the highest match scores will be displayed here
                </CardDescription>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      {/* Company Video Pitch Dialog */}
      <Dialog open={!!selectedOpportunity && !showSkillGapDialog} onOpenChange={() => setSelectedOpportunity(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedOpportunity?.title}</DialogTitle>
            <DialogDescription>{selectedOpportunity?.company?.name}</DialogDescription>
          </DialogHeader>
          
          <div className="bg-gray-100 aspect-video rounded-md flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl text-gray-400 mb-2">
                <i className="ri-video-line"></i>
              </div>
              <p className="text-sm text-gray-500">
                Video pitch would play here using the URL: {selectedOpportunity?.videoPitch}
              </p>
            </div>
          </div>
          
          <div className="mt-4">
            <h4 className="font-medium mb-2">Position Details</h4>
            <p className="text-sm text-gray-600 mb-4">{selectedOpportunity?.description}</p>
            
            <h4 className="font-medium mb-2">Requirements</h4>
            <ul className="list-disc list-inside text-sm text-gray-600">
              {selectedOpportunity?.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>
          
          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={() => setSelectedOpportunity(null)}>
              Close
            </Button>
            <Button className="bg-primary" onClick={() => handleApply(selectedOpportunity?.id || 0)}>
              Apply Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Skill Gap Dialog */}
      <Dialog open={showSkillGapDialog} onOpenChange={(open) => {
        setShowSkillGapDialog(open);
        if (!open) setSelectedOpportunity(null);
      }}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Skill Gap Analysis</DialogTitle>
            <DialogDescription>
              For {selectedOpportunity?.title} at {selectedOpportunity?.company?.name}
            </DialogDescription>
          </DialogHeader>
          
          <SkillGapCard opportunity={selectedOpportunity} userSkills={skills || []} />
          
          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={() => {
              setShowSkillGapDialog(false);
              setSelectedOpportunity(null);
            }}>
              Close
            </Button>
            <Button className="bg-primary" onClick={() => {
              // Navigate to learning page with these skills pre-selected
              console.log("Redirecting to learning page with skill gaps");
              setShowSkillGapDialog(false);
              setSelectedOpportunity(null);
            }}>
              Bridge These Gaps
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
