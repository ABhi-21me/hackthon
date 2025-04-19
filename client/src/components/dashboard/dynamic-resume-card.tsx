import { useQuery } from '@tanstack/react-query';
import { User, Skill } from '@/lib/types';
import { currentUser as mockUser, userSkills as mockSkills } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function DynamicResumeCard() {
  const { data: user } = useQuery<User>({
    queryKey: ['/api/users/1'],
    initialData: mockUser,
  });

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ['/api/users/1/skills'],
    initialData: mockSkills,
  });

  // Resume strength scores
  const resumeScores = [
    { category: 'Technical Skills', score: 85 },
    { category: 'Experience', score: 70 },
    { category: 'Certifications', score: 60 }
  ];

  return (
    <div className="bg-gradient-to-br from-[#1ED760]/10 to-[#1ED760]/5 rounded-xl p-6 shadow-md border border-[#1ED760]/20 hover:translate-y-[-5px] hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-poppins font-semibold text-xl mb-2 text-[#1ED760]">AI Dynamic Resume</h3>
          <p className="text-gray-600 mb-4">Your resume evolves with you based on your skills and achievements.</p>
        </div>
        <div className="h-12 w-12 rounded-lg bg-[#1ED760] flex items-center justify-center text-white">
          <i className="ri-file-chart-line text-2xl"></i>
        </div>
      </div>
      
      <div className="bg-white rounded-lg p-4 mb-5 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-medium font-poppins">Resume Strength</h4>
          <span className="text-sm font-medium px-2 py-0.5 bg-[#1ED760]/10 text-[#1ED760] rounded-full">Strong</span>
        </div>
        
        <div className="grid grid-cols-3 gap-3 mb-3">
          {resumeScores.map((stat, index) => (
            <div className="flex flex-col" key={index}>
              <span className="text-xs text-gray-500">{stat.category}</span>
              <div className="mt-1 flex items-center">
                <div className="h-2 w-full bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-[#1ED760] rounded-full" 
                    style={{ width: `${stat.score}%` }}
                  ></div>
                </div>
                <span className="ml-2 text-xs font-mono">{stat.score}%</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-sm text-gray-600 mt-2">
          <i className="ri-lightbulb-line text-[#1ED760] mr-1"></i>
          <span>AI suggests adding your recent React project to boost front-end skills.</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <span className="font-mono px-2 py-0.5 bg-gray-200 rounded-md text-xs mr-2">PDF</span>
          <span className="font-mono px-2 py-0.5 bg-gray-200 rounded-md text-xs mr-2">DOCX</span>
          <span className="font-mono px-2 py-0.5 bg-gray-200 rounded-md text-xs">ATS</span>
        </div>
        <Button className="bg-[#1ED760] hover:bg-[#1ED760]/90 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center">
          <i className="ri-download-line mr-1"></i> Download
        </Button>
      </div>
    </div>
  );
}
