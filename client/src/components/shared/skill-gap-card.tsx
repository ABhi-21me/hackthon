import { SkillGap, Opportunity, Skill } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

interface SkillGapCardProps {
  skillGaps?: SkillGap[];
  opportunity?: Opportunity | null;
  userSkills?: Skill[];
  detailed?: boolean;
}

export default function SkillGapCard({ skillGaps, opportunity, userSkills, detailed = false }: SkillGapCardProps) {
  // If opportunity is provided, generate skill gaps based on job requirements vs. user skills
  const generatedSkillGaps = opportunity && userSkills ? generateSkillGapsFromOpportunity(opportunity, userSkills) : null;
  const gapsToDisplay = skillGaps || generatedSkillGaps || [];
  
  if (gapsToDisplay.length === 0) {
    return (
      <div className="text-center p-4">
        <p className="text-gray-500">No skill gaps identified.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {opportunity && (
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 mb-4">
          <h3 className="font-medium mb-2">Opportunity Requirements</h3>
          <ul className="list-disc list-inside text-sm space-y-1">
            {opportunity.requirements.map((req, index) => (
              <li key={index} className="text-gray-700">{req}</li>
            ))}
          </ul>
        </div>
      )}
      
      {gapsToDisplay.map((skillGap, index) => (
        <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <div className="font-medium">{skillGap.name}</div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              skillGap.priority === 'High' 
                ? 'bg-[#FF6B6B]/10 text-[#FF6B6B]' 
                : 'bg-[#1ED760]/10 text-[#1ED760]'
            }`}>
              {skillGap.priority} Priority
            </span>
          </div>
          
          <div className="flex items-center mb-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  skillGap.priority === 'High' ? 'bg-[#FF6B6B]' : 'bg-[#1ED760]'
                }`}
                style={{ width: `${skillGap.currentLevel}%` }}
              ></div>
            </div>
            <span className="ml-2 text-xs font-mono text-gray-500">{skillGap.currentLevel}%</span>
          </div>
          
          <div className="text-xs text-gray-600">Target level: {skillGap.targetLevel}%</div>
          
          {(detailed || opportunity) && (
            <>
              <div className="mt-3 text-xs text-gray-600 font-medium">Suggested actions:</div>
              <ul className="text-xs text-gray-600 list-disc list-inside ml-1 mt-1">
                {skillGap.actions.map((action, actionIndex) => (
                  <li key={actionIndex}>{action}</li>
                ))}
              </ul>
              
              {detailed && (
                <div className="mt-3">
                  <Button variant="link" className="p-0 h-auto text-xs text-primary">
                    Find resources for {skillGap.name}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

// Helper function to generate skill gaps based on job requirements
function generateSkillGapsFromOpportunity(opportunity: Opportunity, userSkills: Skill[]): SkillGap[] {
  const requiredSkills = extractSkillsFromRequirements(opportunity.requirements);
  
  return requiredSkills.map(requiredSkill => {
    const userSkill = userSkills.find(skill => 
      skill.name.toLowerCase() === requiredSkill.toLowerCase() ||
      requiredSkill.toLowerCase().includes(skill.name.toLowerCase())
    );
    
    const currentLevel = userSkill?.proficiency || 20; // Assume some basic knowledge
    const targetLevel = 85; // Target proficiency level for job requirements
    const gap = targetLevel - currentLevel;
    
    return {
      name: requiredSkill,
      priority: gap > 30 ? 'High' : 'Medium',
      currentLevel,
      targetLevel,
      actions: generateActions(requiredSkill, gap)
    };
  });
}

// Helper function to extract skills from job requirements
function extractSkillsFromRequirements(requirements: string[]): string[] {
  const commonSkills = [
    'React', 'JavaScript', 'TypeScript', 'Node.js', 'HTML', 'CSS',
    'Team Leadership', 'Project Management', 'System Architecture',
    'Communication', 'Problem Solving', 'Frontend', 'Backend', 'Full Stack'
  ];
  
  const foundSkills = new Set<string>();
  
  requirements.forEach(req => {
    commonSkills.forEach(skill => {
      if (req.toLowerCase().includes(skill.toLowerCase())) {
        foundSkills.add(skill);
      }
    });
    
    // Extract years of experience if present
    const yearsMatch = req.match(/(\d+)[\+]?\s+years?/i);
    if (yearsMatch && yearsMatch[1]) {
      const years = parseInt(yearsMatch[1]);
      if (years >= 5) {
        foundSkills.add('Senior Level Experience');
      }
    }
  });
  
  return [...foundSkills];
}

// Helper function to generate suggested actions
function generateActions(skill: string, gap: number): string[] {
  const actions = [];
  
  if (gap > 50) {
    actions.push(`Take a comprehensive ${skill} course`);
    actions.push(`Build projects focused on ${skill}`);
  } else if (gap > 30) {
    actions.push(`Complete intermediate ${skill} tutorials`);
    actions.push(`Join a community project using ${skill}`);
  } else {
    actions.push(`Practice advanced ${skill} techniques`);
    actions.push(`Mentor others in ${skill}`);
  }
  
  if (skill.includes('Leadership') || skill.includes('Management')) {
    actions.push('Take on leadership roles in small team projects');
  }
  
  return actions;
}
