import { Achievement } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  // Format the time since the achievement was earned
  const timeAgo = formatDistanceToNow(new Date(achievement.earnedAt), { addSuffix: true });
  
  return (
    <div className="flex items-center p-3 bg-gray-50 rounded-lg transition-all hover:bg-gray-100">
      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
        <i className={`${achievement.icon} text-primary text-xl`}></i>
      </div>
      <div className="ml-4 flex-grow">
        <h4 className="font-medium text-sm">{achievement.name}</h4>
        <p className="text-xs text-gray-600">{achievement.description}</p>
      </div>
      <div className="ml-auto flex flex-col items-end">
        <span className="badge-count bg-[#1ED760] text-white text-xs px-2 py-0.5 rounded-full">
          +{achievement.pointsAwarded} pts
        </span>
        <span className="text-xs text-gray-500 mt-1">{timeAgo}</span>
      </div>
    </div>
  );
}
