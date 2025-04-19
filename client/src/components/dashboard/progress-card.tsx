import { ProgressCardProps } from '@/lib/types';
import { Link } from 'wouter';

export default function ProgressCard({ 
  title, 
  description, 
  progress, 
  icon, 
  color, 
  value, 
  actionText, 
  actionLink 
}: ProgressCardProps) {
  const colorMap = {
    primary: {
      icon: 'text-primary',
      progress: 'bg-primary',
      action: 'text-primary hover:underline'
    },
    secondary: {
      icon: 'text-[#1ED760]',
      progress: 'bg-[#1ED760]',
      action: 'text-[#1ED760] hover:underline'
    },
    accent: {
      icon: 'text-[#FF6B6B]',
      progress: 'bg-[#FF6B6B]',
      action: 'text-[#FF6B6B] hover:underline'
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 hover:translate-y-[-5px] hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-poppins font-semibold text-lg">{title}</h3>
          <p className="text-gray-500 text-sm">{description}</p>
        </div>
        <span className={`text-2xl ${colorMap[color].icon}`}>
          <i className={icon}></i>
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
        <div 
          className={`${colorMap[color].progress} h-2.5 rounded-full transition-all duration-500 ease-in-out`} 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{value}</span>
        <Link href={actionLink}>
          <a className={colorMap[color].action}>{actionText}</a>
        </Link>
      </div>
    </div>
  );
}
