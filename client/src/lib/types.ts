export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  careerPoints: number;
  level: number;
}

export interface Skill {
  id: number;
  userId: number;
  name: string;
  category: string;
  proficiency: number;
  isVerified: boolean;
}

export interface Career {
  id: number;
  title: string;
  description: string;
  category: string;
  salary?: string;
  requirements: string[];
}

export interface Company {
  id: number;
  name: string;
  description: string;
  logo?: string;
  industry: string;
}

export interface Opportunity {
  id: number;
  companyId: number;
  company?: Company;
  title: string;
  description: string;
  salary?: string;
  location: string;
  type: string;
  requirements: string[];
  videoPitch?: string;
  match?: number;
}

export interface Achievement {
  id: number;
  userId: number;
  name: string;
  description: string;
  icon: string;
  pointsAwarded: number;
  earnedAt: string;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  requirementType: string;
  requirementValue: string;
}

export interface UserBadge {
  id: number;
  userId: number;
  badgeId: number;
  badge: Badge;
  earnedAt: string;
}

export interface SkillGap {
  name: string;
  priority: string;
  currentLevel: number;
  targetLevel: number;
  actions: string[];
}

export interface CareerMilestone {
  title: string;
  description: string;
  completed: boolean;
  estimatedTimeToReach: number;
}

export interface CareerPath {
  id: number;
  userId: number;
  currentRole: string;
  targetRole: string;
  timeframe: number;
  milestones: CareerMilestone[];
  skillGaps: SkillGap[];
}

export interface AiCloneProjection {
  years: number;
  role: string;
  skills: { name: string; level: number }[];
}

export interface AiClone {
  id: number;
  userId: number;
  currentRole: string;
  projections: AiCloneProjection[];
  lastUpdated: string;
}

export interface ChatMessage {
  id: number;
  userId: number;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface ProgressCardProps {
  title: string;
  description: string;
  progress: number;
  icon: string;
  color: 'primary' | 'secondary' | 'accent';
  value: string;
  actionText: string;
  actionLink: string;
}

export interface Company {
  name: string;
  logo: string;
}

export interface Opportunity {
  id: number;
  title: string;
  company: Company;
  location: string;
  type: string;
  match?: number;
  salary?: string;
  requirements: string[];
}

export interface OpportunityCardProps {
  opportunity: Opportunity;
  onApply: (id: number) => void;
  onWatchPitch: (id: number) => void;
  onViewSkillGap?: (id: number) => void;
}
