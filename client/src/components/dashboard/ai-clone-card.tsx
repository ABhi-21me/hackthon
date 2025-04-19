import { useQuery } from '@tanstack/react-query';
import { AiClone } from '@/lib/types';
import { aiClone as mockAiClone } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';

export default function AiCloneCard() {
  const { data: aiClone } = useQuery<AiClone>({
    queryKey: ['/api/users/1/ai-clone'],
    initialData: mockAiClone,
  });

  const getYearProjection = (years: number) => {
    return aiClone?.projections.find(p => p.years === years);
  };

  const twoYearProjection = getYearProjection(2);
  const fiveYearProjection = getYearProjection(5);

  return (
    <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 shadow-md border border-primary/20 hover:translate-y-[-5px] hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-poppins font-semibold text-xl mb-2 text-primary">AI Career Clone</h3>
          <p className="text-gray-600 mb-4">Explore your future career path with an AI-powered digital twin.</p>
        </div>
        <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center text-white">
          <i className="ri-user-settings-line text-2xl"></i>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center">
            <span>JD</span>
          </div>
          <div className="h-10 w-10 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center -ml-2">
            <i className="ri-ai-generate"></i>
          </div>
          <div className="h-px flex-grow bg-primary/30 ml-2"></div>
          <div className="h-10 w-10 rounded-full bg-[#1ED760] text-white flex items-center justify-center ml-2">
            <i className="ri-award-line"></i>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white p-3 rounded-lg text-center">
            <p className="text-xs text-gray-500">Current</p>
            <p className="font-medium text-sm">{aiClone?.currentRole}</p>
          </div>
          <div className="bg-white p-3 rounded-lg text-center">
            <p className="text-xs text-gray-500">+2 Years</p>
            <p className="font-medium text-sm">{twoYearProjection?.role || 'Loading...'}</p>
          </div>
          <div className="bg-white p-3 rounded-lg text-center">
            <p className="text-xs text-gray-500">+5 Years</p>
            <p className="font-medium text-sm">{fiveYearProjection?.role || 'Loading...'}</p>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">
          Last updated: <span className="font-medium">
            {aiClone?.lastUpdated 
              ? formatDistanceToNow(new Date(aiClone.lastUpdated), { addSuffix: true }) 
              : 'Never'}
          </span>
        </span>
        <Button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
          <i className="ri-refresh-line mr-1"></i> Update Clone
        </Button>
      </div>
    </div>
  );
}
