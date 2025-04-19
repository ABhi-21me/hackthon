import { Badge } from '@/lib/types';

interface BadgeDisplayProps {
  badge: Badge;
  unlocked: boolean;
}

export default function BadgeDisplay({ badge, unlocked }: BadgeDisplayProps) {
  return (
    <div className="text-center">
      <div 
        className={`h-16 w-16 mx-auto mb-2 rounded-full ${
          unlocked
            ? `bg-${getBadgeColor(badge)} flex items-center justify-center`
            : 'bg-gray-200 flex items-center justify-center'
        }`}
      >
        <i className={`${badge.icon} ${unlocked ? 'text-white' : 'text-gray-400'} text-2xl`}></i>
      </div>
      <p className={`text-xs ${unlocked ? 'font-medium' : 'font-medium text-gray-400'}`}>
        {badge.name}
        {!unlocked && ' (Locked)'}
      </p>
    </div>
  );
}

// Helper function to determine badge color based on badge name or type
function getBadgeColor(badge: Badge): string {
  const name = badge.name.toLowerCase();
  
  if (name.includes('front') || name.includes('code') || name.includes('git')) {
    return 'primary';
  }
  
  if (name.includes('back') || name.includes('data')) {
    return '[#1ED760]';
  }
  
  if (name.includes('network') || name.includes('user')) {
    return '[#FF6B6B]';
  }
  
  // Default color if no specific match
  return 'primary';
}
