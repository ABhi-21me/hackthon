import { CareerPath } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

interface PathVisualizationProps {
  careerPath?: CareerPath;
  timeframe: number;
}

export default function PathVisualization({ careerPath, timeframe }: PathVisualizationProps) {
  if (!careerPath) {
    return (
      <div className="text-center p-8">
        <p>No career path data available</p>
      </div>
    );
  }

  // Filter milestones based on the timeframe
  const filteredMilestones = careerPath.milestones.filter(
    milestone => milestone.estimatedTimeToReach <= timeframe
  );

  // Calculate positions for the visualization
  const calculatePosition = (months: number) => {
    // Calculate position as a percentage of the timeframe
    return Math.min(((months / timeframe) * 80) + 10, 90); // Adding padding of 10% on each side
  };

  return (
    <div className="space-y-6">
      <div className="relative h-72 border border-gray-200 rounded-lg overflow-hidden bg-gray-50 p-4">
        {/* Career path timeline */}
        <div className="absolute left-10 right-10 top-1/2 h-1 bg-gray-200 -translate-y-1/2"></div>
        
        {/* Current position */}
        <div 
          className="absolute top-1/2 -translate-y-1/2" 
          style={{ left: `${calculatePosition(0)}%` }}
        >
          <div className="relative -translate-x-1/2">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white">
                <i className="ri-user-line text-2xl"></i>
              </div>
            </div>
            <div className="text-center mt-2">
              <div className="font-medium">{careerPath.currentRole}</div>
              <div className="text-xs text-gray-500">Current</div>
            </div>
          </div>
        </div>
        
        {/* Milestones */}
        {filteredMilestones.map((milestone, index) => (
          <div 
            key={index}
            className="absolute top-1/2 -translate-y-1/2" 
            style={{ left: `${calculatePosition(milestone.estimatedTimeToReach)}%` }}
          >
            <div className="relative -translate-x-1/2">
              <div className={`w-24 h-24 rounded-full ${
                index === filteredMilestones.length - 1 
                  ? 'bg-[#FF6B6B]/20'
                  : 'bg-[#1ED760]/20'
              } flex items-center justify-center`}>
                <div className={`w-16 h-16 rounded-full ${
                  index === filteredMilestones.length - 1 
                    ? 'bg-[#FF6B6B]'
                    : 'bg-[#1ED760]'
                } flex items-center justify-center text-white`}>
                  <i className={`${
                    index === filteredMilestones.length - 1 
                      ? 'ri-flag-line'
                      : 'ri-road-map-line'
                  } text-2xl`}></i>
                </div>
              </div>
              <div className="text-center mt-2">
                <div className="font-medium">{milestone.title}</div>
                <div className="text-xs text-gray-500">{milestone.estimatedTimeToReach/12} {milestone.estimatedTimeToReach/12 === 1 ? 'year' : 'years'}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Career Stages */}
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-gray-500 mb-1">Current Role</div>
            <div className="font-medium text-sm">{careerPath.currentRole}</div>
            <div className="text-xs text-primary mt-1">Present</div>
          </CardContent>
        </Card>
        
        {filteredMilestones.map((milestone, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="text-xs text-gray-500 mb-1">
                {index === filteredMilestones.length - 1 ? "Target Role" : "Milestone"}
              </div>
              <div className="font-medium text-sm">{milestone.title}</div>
              <div className="text-xs text-primary mt-1">
                ~{milestone.estimatedTimeToReach/12} {milestone.estimatedTimeToReach/12 === 1 ? 'year' : 'years'}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="font-medium mb-2">Career Path Summary</h3>
        <p className="text-sm text-gray-600">
          This career path takes you from {careerPath.currentRole} to {careerPath.targetRole} over approximately {timeframe/12} years.
          The path focuses on developing your technical and leadership skills, with key milestones along the way.
        </p>
        
        {filteredMilestones.length < careerPath.milestones.length && (
          <div className="mt-2 text-sm text-primary">
            <i className="ri-information-line mr-1"></i>
            Some milestones are beyond your selected timeframe. Adjust the timeframe to see more.
          </div>
        )}
      </div>
    </div>
  );
}
