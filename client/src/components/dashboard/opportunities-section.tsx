import { useQuery } from '@tanstack/react-query';
import { Opportunity } from '@/lib/types';
import { opportunities as mockOpportunities } from '@/lib/mock-data';
import { Link } from 'wouter';
import OpportunityCard from '@/components/shared/opportunity-card';

export default function OpportunitiesSection() {
  const { data: opportunities, isLoading } = useQuery<Opportunity[]>({
    queryKey: ['/api/opportunities'],
    initialData: mockOpportunities,
  });

  const handleApply = (id: number) => {
    console.log(`Applying to opportunity ${id}`);
    // This would typically open an application form or redirect to an application page
  };

  const handleWatchPitch = (id: number) => {
    console.log(`Watching pitch for opportunity ${id}`);
    // This would typically open a video player to show the company's pitch
  };

  const handleViewSkillGap = (id: number) => {
    console.log(`Viewing skill gap for opportunity ${id}`);
    // This would typically open a modal showing skill gaps for this opportunity
  };

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-poppins">Personalized Opportunities</h2>
        <Link href="/opportunities">
          <a className="text-primary hover:text-primary/80 flex items-center text-sm font-medium">
            View All <i className="ri-arrow-right-line ml-1"></i>
          </a>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <p>Loading opportunities...</p>
        ) : (
          opportunities?.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onApply={handleApply}
              onWatchPitch={handleWatchPitch}
              onViewSkillGap={handleViewSkillGap}
            />
          ))
        )}
      </div>
    </div>
  );
}
