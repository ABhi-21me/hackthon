import { OpportunityCardProps } from '@/lib/types';
import { Button } from '@/components/ui/button';

export default function OpportunityCard({ 
  opportunity, 
  onApply, 
  onWatchPitch,
  onViewSkillGap
}: OpportunityCardProps) {
  const getMatchColor = (match: number) => {
    if (match >= 90) return 'bg-[#1ED760]/10 text-[#1ED760]';
    if (match >= 80) return 'bg-[#1ED760]/10 text-[#1ED760]';
    return 'bg-[#FF6B6B]/10 text-[#FF6B6B]';
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:translate-y-[-5px] hover:shadow-lg transition-all duration-300">
      <div className="h-28 bg-primary/10 flex items-center justify-center p-4 relative overflow-hidden">
        {opportunity.company?.logo ? (
          <img 
            src={opportunity.company.logo} 
            alt={`${opportunity.company.name} logo`} 
            className="h-16 object-contain hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://placehold.co/200x100/4F46E5/ffffff?text=${opportunity.company.name.charAt(0)}`;
            }}
          />
        ) : (
          <div className="h-16 w-16 bg-primary/20 rounded-xl flex items-center justify-center">
            <span className="text-primary text-2xl font-bold">{opportunity.company?.name?.charAt(0) || "C"}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-poppins font-semibold">{opportunity.title}</h3>
            <p className="text-gray-600 text-sm">{opportunity.company?.name}</p>
          </div>
          {opportunity.match && (
            <span className={`${getMatchColor(opportunity.match)} text-xs px-2 py-1 rounded-full`}>
              {opportunity.match}% Match
            </span>
          )}
        </div>
        
        <div className="flex flex-wrap mb-3 text-xs">
          {opportunity.salary && (
            <span className="bg-gray-100 rounded-full px-2 py-1 mr-2 mb-2">{opportunity.salary}</span>
          )}
          <span className="bg-gray-100 rounded-full px-2 py-1 mr-2 mb-2">{opportunity.location}</span>
          <span className="bg-gray-100 rounded-full px-2 py-1 mb-2">{opportunity.type}</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <Button 
            variant="ghost" 
            className="text-primary text-sm flex items-center"
            onClick={() => onWatchPitch(opportunity.id)}
          >
            <i className="ri-play-circle-line mr-1"></i> Watch pitch
          </Button>
          
          {opportunity.match && opportunity.match < 80 ? (
            <Button 
              variant="outline" 
              className="border border-primary text-primary px-3 py-1 rounded-md text-sm font-medium hover:bg-primary/5"
              onClick={() => onViewSkillGap?.(opportunity.id)}
            >
              View Skills Gap
            </Button>
          ) : (
            <Button 
              className="bg-primary text-white px-3 py-1 rounded-md text-sm font-medium"
              onClick={() => onApply(opportunity.id)}
            >
              Apply Now
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
