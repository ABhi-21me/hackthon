import {
  User,
  Skill,
  CareerPath,
  AiClone,
  Opportunity,
  Achievement,
  Badge,
  UserBadge,
  ChatMessage
} from './types';

export const currentUser: User = {
  id: 1,
  username: 'demo',
  email: 'demo@careerforge.ai',
  firstName: 'James',
  lastName: 'Doe',
  profilePicture: undefined,
  careerPoints: 2458,
  level: 8
};

export const userSkills: Skill[] = [
  {
    id: 1,
    userId: 1,
    name: 'React',
    category: 'Frontend',
    proficiency: 85,
    isVerified: true
  },
  {
    id: 2,
    userId: 1,
    name: 'TypeScript',
    category: 'Development',
    proficiency: 80,
    isVerified: true
  },
  {
    id: 3,
    userId: 1,
    name: 'Node.js',
    category: 'Backend',
    proficiency: 70,
    isVerified: true
  }
];

export const careerPath: CareerPath = {
  id: 1,
  userId: 1,
  currentRole: 'Junior Developer',
  targetRole: 'Technical Lead',
  timeframe: 36, // 3 years
  milestones: [
    {
      title: 'Senior Developer',
      description: 'Become a senior developer with expertise in frontend technologies',
      completed: false,
      estimatedTimeToReach: 18 // 1.5 years
    },
    {
      title: 'Technical Lead',
      description: 'Lead technical decisions and mentor junior developers',
      completed: false,
      estimatedTimeToReach: 36 // 3 years
    }
  ],
  skillGaps: [
    {
      name: 'Team Leadership',
      priority: 'High',
      currentLevel: 35,
      targetLevel: 80,
      actions: ['Lead a small project team', 'Take leadership course']
    },
    {
      name: 'System Architecture',
      priority: 'Medium',
      currentLevel: 60,
      targetLevel: 90,
      actions: ['Complete system design course', 'Contribute to architecture decisions']
    }
  ]
};

export const aiClone: AiClone = {
  id: 1,
  userId: 1,
  currentRole: 'Junior Developer',
  projections: [
    {
      years: 2,
      role: 'Senior Developer',
      skills: [
        { name: 'React', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Team Leadership', level: 70 }
      ]
    },
    {
      years: 5,
      role: 'Technical Lead',
      skills: [
        { name: 'System Architecture', level: 85 },
        { name: 'Team Leadership', level: 90 },
        { name: 'Project Management', level: 80 }
      ]
    }
  ],
  lastUpdated: new Date().toISOString()
};

export const opportunities: Opportunity[] = [
  {
    id: 1,
    companyId: 1,
    company: {
      id: 1,
      name: 'TechCorp Inc.',
      description: 'A leading technology company focused on innovative solutions',
      logo: 'https://via.placeholder.com/150',
      industry: 'Technology'
    },
    title: 'Senior Frontend Developer',
    description: 'Lead frontend development projects using React and TypeScript',
    salary: '$90K - $120K',
    location: 'Remote',
    type: 'Full-time',
    requirements: ['5+ years React experience', 'TypeScript', 'Team leadership'],
    videoPitch: 'https://example.com/pitch1.mp4',
    match: 95
  },
  {
    id: 2,
    companyId: 2,
    company: {
      id: 2,
      name: 'Innovate Startup',
      description: 'An emerging startup disrupting traditional markets',
      logo: 'https://via.placeholder.com/150',
      industry: 'Technology'
    },
    title: 'Full Stack Engineer',
    description: 'Build and maintain full-stack applications',
    salary: '$80K - $110K',
    location: 'Hybrid',
    type: 'Full-time',
    requirements: ['3+ years experience', 'React', 'Node.js', 'MongoDB'],
    videoPitch: 'https://example.com/pitch2.mp4',
    match: 87
  },
  {
    id: 3,
    companyId: 3,
    company: {
      id: 3,
      name: 'Global Tech Solutions',
      description: 'Enterprise-level technology solutions provider',
      logo: 'https://via.placeholder.com/150',
      industry: 'Technology'
    },
    title: 'Frontend Team Lead',
    description: 'Lead a team of frontend developers on enterprise projects',
    salary: '$110K - $150K',
    location: 'On-site',
    type: 'Full-time',
    requirements: ['7+ years experience', 'Team management', 'Enterprise apps'],
    videoPitch: 'https://example.com/pitch3.mp4',
    match: 78
  }
];

export const achievements: Achievement[] = [
  {
    id: 1,
    userId: 1,
    name: 'Code Master',
    description: 'Completed 5 coding challenges',
    icon: 'ri-code-box-line',
    pointsAwarded: 250,
    earnedAt: new Date().toISOString()
  },
  {
    id: 2,
    userId: 1,
    name: 'Knowledge Seeker',
    description: 'Finished React Advanced course',
    icon: 'ri-book-read-line',
    pointsAwarded: 350,
    earnedAt: new Date().toISOString()
  },
  {
    id: 3,
    userId: 1,
    name: 'Team Player',
    description: 'Connected with 3 new professionals',
    icon: 'ri-group-line',
    pointsAwarded: 100,
    earnedAt: new Date().toISOString()
  }
];

export const badges: Badge[] = [
  {
    id: 1,
    name: 'Front-end Pro',
    description: 'Master of frontend technologies',
    icon: 'ri-code-line',
    requirementType: 'Skill',
    requirementValue: 'frontend'
  },
  {
    id: 2,
    name: 'Backend Basics',
    description: 'Understanding of backend technologies',
    icon: 'ri-database-2-line',
    requirementType: 'Skill',
    requirementValue: 'backend'
  },
  {
    id: 3,
    name: 'Networker',
    description: 'Connected with professionals in the industry',
    icon: 'ri-user-search-line',
    requirementType: 'Achievement',
    requirementValue: 'networking'
  },
  {
    id: 4,
    name: 'Git Master',
    description: 'Expert in version control',
    icon: 'ri-git-branch-line',
    requirementType: 'Skill',
    requirementValue: 'git'
  },
  {
    id: 5,
    name: 'Cloud',
    description: 'Cloud computing skills',
    icon: 'ri-cloud-line',
    requirementType: 'Skill',
    requirementValue: 'cloud'
  },
  {
    id: 6,
    name: 'Leader',
    description: 'Leadership skills and experience',
    icon: 'ri-team-line',
    requirementType: 'Achievement',
    requirementValue: 'leadership'
  }
];

export const userBadges: UserBadge[] = [
  {
    id: 1,
    userId: 1,
    badgeId: 1,
    badge: badges[0],
    earnedAt: new Date().toISOString()
  },
  {
    id: 2,
    userId: 1,
    badgeId: 2,
    badge: badges[1],
    earnedAt: new Date().toISOString()
  },
  {
    id: 3,
    userId: 1,
    badgeId: 3,
    badge: badges[2],
    earnedAt: new Date().toISOString()
  },
  {
    id: 4,
    userId: 1,
    badgeId: 4,
    badge: badges[3],
    earnedAt: new Date().toISOString()
  }
];

export const chatMessages: ChatMessage[] = [
  {
    id: 1,
    userId: 1,
    sender: 'ai',
    content: 'Welcome back, James! Based on your recent progress, I\'ve identified some learning opportunities to help you reach your goal of becoming a Technical Lead. Would you like to see them?',
    timestamp: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 2,
    userId: 1,
    sender: 'user',
    content: 'Yes, please show me those opportunities.',
    timestamp: new Date(Date.now() - 3500000).toISOString()
  },
  {
    id: 3,
    userId: 1,
    sender: 'ai',
    content: 'Great! I recommend these learning paths to develop your leadership skills:\n\n- "Team Leadership for Developers" course\n- "System Architecture Fundamentals" certification\n- Join the "Tech Lead Mentorship Program"\n\nWould you like me to enroll you in any of these programs?',
    timestamp: new Date(Date.now() - 3400000).toISOString()
  }
];

export const progressCards = [
  {
    title: 'Profile Completion',
    description: 'Almost there!',
    progress: 85,
    icon: 'ri-user-line',
    color: 'primary' as const,
    value: '85% Complete',
    actionText: 'Complete now',
    actionLink: '/profile'
  },
  {
    title: 'Skill Development',
    description: 'Weekly learning goal',
    progress: 65,
    icon: 'ri-book-open-line',
    color: 'secondary' as const,
    value: '13/20 hours completed',
    actionText: 'Continue learning',
    actionLink: '/learning'
  },
  {
    title: 'Networking',
    description: 'Build your connections',
    progress: 40,
    icon: 'ri-links-line',
    color: 'accent' as const,
    value: '4/10 connections this week',
    actionText: 'Find connections',
    actionLink: '/networking'
  }
];
