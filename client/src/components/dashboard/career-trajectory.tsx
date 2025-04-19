import { useQuery } from '@tanstack/react-query';
import { CareerPath, SkillGap } from '@/lib/types';
import { careerPath as mockCareerPath } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function CareerTrajectory() {
  const [timeframeFilter, setTimeframeFilter] = useState<number>(3); // Default to 3 years

  const { data: careerPath } = useQuery<CareerPath>({
    queryKey: ['/api/users/1/career-path'],
    initialData: mockCareerPath,
  });

  const filteredMilestones = careerPath?.milestones.filter(
    milestone => milestone.estimatedTimeToReach <= timeframeFilter * 12
  ) || [];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Career Path Visualization */}
        <div className="lg:w-2/3">
          <div className="mb-4 flex items-center">
            <h3 className="font-poppins font-semibold text-lg">Career Progression Map</h3>
            <div className="ml-auto flex items-center">
              <Button
                onClick={() => setTimeframeFilter(1)}
                variant={timeframeFilter === 1 ? "default" : "outline"}
                size="sm"
                className={`text-xs mr-2 ${timeframeFilter === 1 ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                1 Year
              </Button>
              <Button
                onClick={() => setTimeframeFilter(3)}
                variant={timeframeFilter === 3 ? "default" : "outline"}
                size="sm"
                className={`text-xs mr-2 ${timeframeFilter === 3 ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                3 Years
              </Button>
              <Button
                onClick={() => setTimeframeFilter(5)}
                variant={timeframeFilter === 5 ? "default" : "outline"}
                size="sm"
                className={`text-xs ${timeframeFilter === 5 ? 'bg-primary text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                5 Years
              </Button>
            </div>
          </div>
          
          <div className="relative h-64 border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
            {/* Career path visualization */}
            <div className="absolute inset-0 p-4">
              <div className="relative h-full">
                {/* Current position */}
                <div className="absolute left-[20%] top-1/2 w-20 h-20 -mt-10 -ml-10">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                      <i className="ri-user-line text-xl"></i>
                    </div>
                  </div>
                  <div className="mt-1 text-center text-xs font-medium">Current</div>
                </div>
                
                {/* Path line */}
                <div className="absolute left-[20%] top-1/2 w-[60%] h-1 bg-primary/30"></div>
                
                {/* Target position */}
                <div className="absolute right-[20%] top-1/2 w-20 h-20 -mt-10 -mr-10">
                  <div className="w-20 h-20 rounded-full bg-[#1ED760]/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#1ED760] flex items-center justify-center text-white">
                      <i className="ri-award-line text-xl"></i>
                    </div>
                  </div>
                  <div className="mt-1 text-center text-xs font-medium">Goal</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Current Role</div>
              <div className="font-medium text-sm">{careerPath?.currentRole}</div>
              <div className="text-xs text-primary mt-1">Present</div>
            </div>
            
            {filteredMilestones.map((milestone, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">
                  {index === 0 ? "Next Step" : "Future Goal"}
                </div>
                <div className="font-medium text-sm">{milestone.title}</div>
                <div className="text-xs text-primary mt-1">
                  ~{milestone.estimatedTimeToReach / 12} {milestone.estimatedTimeToReach / 12 === 1 ? 'year' : 'years'}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Skill Gap Analysis */}
        <div className="lg:w-1/3 border-l-0 lg:border-l border-gray-200 lg:pl-6">
          <h3 className="font-poppins font-semibold text-lg mb-4">Skill Gap Analysis</h3>
          <div className="space-y-4">
            {careerPath?.skillGaps.map((skillGap: SkillGap, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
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
                <div className="text-xs text-gray-600">Suggested actions:</div>
                <ul className="text-xs text-gray-600 list-disc list-inside ml-1 mt-1">
                  {skillGap.actions.map((action, actionIndex) => (
                    <li key={actionIndex}>{action}</li>
                  ))}
                </ul>
              </div>
            ))}
            
            <Button variant="outline" className="w-full mt-3 text-primary border border-primary hover:bg-primary/5 rounded-lg py-2 text-sm font-medium">
              View Full Analysis
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
