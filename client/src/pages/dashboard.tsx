import { useQuery } from '@tanstack/react-query';
import { User } from '@/lib/types';
import { currentUser as mockUser, progressCards as mockProgressCards } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import ProgressCard from '@/components/dashboard/progress-card';
import AiCloneCard from '@/components/dashboard/ai-clone-card';
import DynamicResumeCard from '@/components/dashboard/dynamic-resume-card';
import CareerTrajectory from '@/components/dashboard/career-trajectory';
import OpportunitiesSection from '@/components/dashboard/opportunities-section';
import AiAssistantSection from '@/components/dashboard/ai-assistant-section';
import GamificationSection from '@/components/dashboard/gamification-section';

export default function Dashboard() {
  const { data: user, isLoading: isLoadingUser } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-10 slide-up">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold font-poppins">
              Welcome back, {isLoadingUser ? '...' : user?.firstName}!
            </h1>
            <p className="text-gray-600 mt-1">Here's your career development snapshot for today.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center">
            <div className="bg-white shadow rounded-lg px-4 py-3 flex items-center mr-4">
              <div className="flex flex-col">
                <span className="text-xs text-gray-500">Career Points</span>
                <span className="font-mono font-bold text-primary text-xl">{user?.careerPoints.toLocaleString()}</span>
              </div>
              <div className="ml-3 h-8 w-8 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                <i className="ri-award-line text-primary"></i>
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md flex items-center font-medium">
              <i className="ri-sparkling-line mr-1"></i> 
              <span>Career Boost</span>
            </Button>
          </div>
        </div>
        
        {/* Progress Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {mockProgressCards.map((card, index) => (
            <ProgressCard
              key={index}
              title={card.title}
              description={card.description}
              progress={card.progress}
              icon={card.icon}
              color={card.color}
              value={card.value}
              actionText={card.actionText}
              actionLink={card.actionLink}
            />
          ))}
        </div>
      </div>

      {/* AI Features */}
      <div className="mb-12 slide-up" style={{ animationDelay: '100ms' }}>
        <h2 className="text-2xl font-bold font-poppins mb-6">Your AI Career Tools</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AiCloneCard />
          <DynamicResumeCard />
        </div>
      </div>

      {/* Career Trajectory */}
      <div className="slide-up" style={{ animationDelay: '200ms' }}>
        <CareerTrajectory />
      </div>

      {/* Opportunities Section */}
      <div className="slide-up" style={{ animationDelay: '300ms' }}>
        <OpportunitiesSection />
      </div>

      {/* AI Assistant Section */}
      <div className="slide-up" style={{ animationDelay: '400ms' }}>
        <AiAssistantSection />
      </div>

      {/* Gamification Section */}
      <div className="slide-up" style={{ animationDelay: '500ms' }}>
        <GamificationSection />
      </div>
    </div>
  );
}
