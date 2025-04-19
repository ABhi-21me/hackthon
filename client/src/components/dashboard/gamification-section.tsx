import { useQuery } from '@tanstack/react-query';
import { Achievement, UserBadge } from '@/lib/types';
import { achievements as mockAchievements, userBadges as mockUserBadges, badges as mockBadges } from '@/lib/mock-data';
import { Link } from 'wouter';
import AchievementCard from '@/components/shared/achievement-card';
import BadgeDisplay from '@/components/shared/badge-display';

export default function GamificationSection() {
  const { data: achievements, isLoading: isLoadingAchievements } = useQuery<Achievement[]>({
    queryKey: ['/api/users/1/achievements'],
    initialData: mockAchievements,
  });

  const { data: userBadges, isLoading: isLoadingBadges } = useQuery<UserBadge[]>({
    queryKey: ['/api/users/1/badges'],
    initialData: mockUserBadges,
  });

  // Get all available badges, not just the ones the user has
  const { data: allBadges } = useQuery<UserBadge['badge'][]>({
    queryKey: ['/api/badges'],
    initialData: mockBadges,
  });

  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-poppins">Your Achievement Board</h2>
        <Link href="/achievements">
          <a className="text-primary hover:text-primary/80 flex items-center text-sm font-medium">
            View All <i className="ri-arrow-right-line ml-1"></i>
          </a>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Achievements */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-poppins font-semibold text-lg mb-4">Recent Achievements</h3>
          
          <div className="space-y-4">
            {isLoadingAchievements ? (
              <p className="text-center text-gray-500">Loading achievements...</p>
            ) : (
              achievements?.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))
            )}
          </div>
        </div>
        
        {/* Badges */}
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-poppins font-semibold text-lg mb-4">Your Badges</h3>
          
          <div className="grid grid-cols-3 gap-4">
            {isLoadingBadges ? (
              <p className="text-center text-gray-500">Loading badges...</p>
            ) : (
              allBadges?.map((badge) => {
                const userHasBadge = userBadges?.some(
                  (userBadge) => userBadge.badgeId === badge.id
                );
                
                return (
                  <BadgeDisplay
                    key={badge.id}
                    badge={badge}
                    unlocked={userHasBadge || false}
                  />
                );
              })
            )}
          </div>
          
          <div className="mt-4 text-center">
            <div className="inline-block bg-gray-100 rounded-full px-3 py-1 text-sm">
              <span className="text-gray-600">Level</span>
              <span className="font-mono font-bold ml-1 text-primary">8</span>
              <span className="text-gray-400 mx-1">|</span>
              <span className="text-gray-600">Progress</span>
              <div className="inline-flex items-center ml-1">
                <div className="w-16 h-2 bg-gray-200 rounded-full">
                  <div className="h-2 bg-primary rounded-full" style={{ width: '75%' }}></div>
                </div>
                <span className="ml-1 text-xs font-mono">75%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
