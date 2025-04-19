import {
  type User,
  type InsertUser,
  type Skill,
  type InsertSkill,
  type Career,
  type InsertCareer,
  type Company,
  type InsertCompany,
  type Opportunity,
  type InsertOpportunity,
  type Achievement,
  type InsertAchievement,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type InsertUserBadge,
  type CareerPath,
  type InsertCareerPath,
  type AiClone,
  type InsertAiClone,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, userData: Partial<User>): Promise<User | undefined>;
  
  // Skill methods
  getSkills(userId: number): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: number, skillData: Partial<Skill>): Promise<Skill | undefined>;
  deleteSkill(id: number): Promise<boolean>;
  
  // Career methods
  getCareers(): Promise<Career[]>;
  getCareer(id: number): Promise<Career | undefined>;
  createCareer(career: InsertCareer): Promise<Career>;
  
  // Company methods
  getCompanies(): Promise<Company[]>;
  getCompany(id: number): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  
  // Opportunity methods
  getOpportunities(): Promise<Opportunity[]>;
  getOpportunity(id: number): Promise<Opportunity | undefined>;
  createOpportunity(opportunity: InsertOpportunity): Promise<Opportunity>;
  getOpportunitiesByCompany(companyId: number): Promise<Opportunity[]>;
  
  // Achievement methods
  getAchievements(userId: number): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
  
  // Badge methods
  getBadges(): Promise<Badge[]>;
  getBadge(id: number): Promise<Badge | undefined>;
  createBadge(badge: InsertBadge): Promise<Badge>;
  
  // User Badge methods
  getUserBadges(userId: number): Promise<(UserBadge & { badge: Badge })[]>;
  createUserBadge(userBadge: InsertUserBadge): Promise<UserBadge>;
  
  // Career Path methods
  getCareerPath(userId: number): Promise<CareerPath | undefined>;
  createCareerPath(careerPath: InsertCareerPath): Promise<CareerPath>;
  updateCareerPath(id: number, careerPathData: Partial<CareerPath>): Promise<CareerPath | undefined>;
  
  // AI Clone methods
  getAiClone(userId: number): Promise<AiClone | undefined>;
  createAiClone(aiClone: InsertAiClone): Promise<AiClone>;
  updateAiClone(id: number, aiCloneData: Partial<AiClone>): Promise<AiClone | undefined>;
  
  // Chat Message methods
  getChatMessages(userId: number): Promise<ChatMessage[]>;
  createChatMessage(chatMessage: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private skills: Map<number, Skill>;
  private careers: Map<number, Career>;
  private companies: Map<number, Company>;
  private opportunities: Map<number, Opportunity>;
  private achievements: Map<number, Achievement>;
  private badges: Map<number, Badge>;
  private userBadges: Map<number, UserBadge>;
  private careerPaths: Map<number, CareerPath>;
  private aiClones: Map<number, AiClone>;
  private chatMessages: Map<number, ChatMessage>;
  
  private currentIds: {
    user: number;
    skill: number;
    career: number;
    company: number;
    opportunity: number;
    achievement: number;
    badge: number;
    userBadge: number;
    careerPath: number;
    aiClone: number;
    chatMessage: number;
  };

  constructor() {
    this.users = new Map();
    this.skills = new Map();
    this.careers = new Map();
    this.companies = new Map();
    this.opportunities = new Map();
    this.achievements = new Map();
    this.badges = new Map();
    this.userBadges = new Map();
    this.careerPaths = new Map();
    this.aiClones = new Map();
    this.chatMessages = new Map();
    
    this.currentIds = {
      user: 1,
      skill: 1,
      career: 1,
      company: 1,
      opportunity: 1,
      achievement: 1,
      badge: 1,
      userBadge: 1,
      careerPath: 1,
      aiClone: 1,
      chatMessage: 1
    };
    
    // Initialize with some demo data
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Initialize companies
    const company1 = this.createCompany({
      name: "TechCorp Inc.",
      description: "A leading technology company focused on innovative solutions",
      logo: "https://via.placeholder.com/150",
      industry: "Technology"
    });
    
    const company2 = this.createCompany({
      name: "Innovate Startup",
      description: "An emerging startup disrupting traditional markets",
      logo: "https://via.placeholder.com/150",
      industry: "Technology"
    });
    
    const company3 = this.createCompany({
      name: "Global Tech Solutions",
      description: "Enterprise-level technology solutions provider",
      logo: "https://via.placeholder.com/150",
      industry: "Technology"
    });
    
    // Initialize opportunities
    this.createOpportunity({
      companyId: company1.id,
      title: "Senior Frontend Developer",
      description: "Lead frontend development projects using React and TypeScript",
      salary: "$90K - $120K",
      location: "Remote",
      type: "Full-time",
      requirements: ["5+ years React experience", "TypeScript", "Team leadership"],
      videoPitch: "https://example.com/pitch1.mp4"
    });
    
    this.createOpportunity({
      companyId: company2.id,
      title: "Full Stack Engineer",
      description: "Build and maintain full-stack applications",
      salary: "$80K - $110K",
      location: "Hybrid",
      type: "Full-time",
      requirements: ["3+ years experience", "React", "Node.js", "MongoDB"],
      videoPitch: "https://example.com/pitch2.mp4"
    });
    
    this.createOpportunity({
      companyId: company3.id,
      title: "Frontend Team Lead",
      description: "Lead a team of frontend developers on enterprise projects",
      salary: "$110K - $150K",
      location: "On-site",
      type: "Full-time",
      requirements: ["7+ years experience", "Team management", "Enterprise apps"],
      videoPitch: "https://example.com/pitch3.mp4"
    });
    
    // Initialize badges
    this.createBadge({
      name: "Front-end Pro",
      description: "Master of frontend technologies",
      icon: "ri-code-line",
      requirementType: "Skill",
      requirementValue: "frontend"
    });
    
    this.createBadge({
      name: "Backend Basics",
      description: "Understanding of backend technologies",
      icon: "ri-database-2-line",
      requirementType: "Skill",
      requirementValue: "backend"
    });
    
    this.createBadge({
      name: "Networker",
      description: "Connected with professionals in the industry",
      icon: "ri-user-search-line",
      requirementType: "Achievement",
      requirementValue: "networking"
    });
    
    this.createBadge({
      name: "Git Master",
      description: "Expert in version control",
      icon: "ri-git-branch-line",
      requirementType: "Skill",
      requirementValue: "git"
    });
    
    this.createBadge({
      name: "Cloud",
      description: "Cloud computing skills",
      icon: "ri-cloud-line",
      requirementType: "Skill",
      requirementValue: "cloud"
    });
    
    this.createBadge({
      name: "Leader",
      description: "Leadership skills and experience",
      icon: "ri-team-line",
      requirementType: "Achievement",
      requirementValue: "leadership"
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentIds.user++;
    const now = new Date();
    const user: User = { 
      ...insertUser, 
      id, 
      careerPoints: 0, 
      level: 1, 
      createdAt: now 
    };
    this.users.set(id, user);
    return user;
  }
  
  async updateUser(id: number, userData: Partial<User>): Promise<User | undefined> {
    const user = await this.getUser(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Skill methods
  async getSkills(userId: number): Promise<Skill[]> {
    return Array.from(this.skills.values()).filter(
      (skill) => skill.userId === userId
    );
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const id = this.currentIds.skill++;
    const newSkill: Skill = { ...skill, id };
    this.skills.set(id, newSkill);
    return newSkill;
  }
  
  async updateSkill(id: number, skillData: Partial<Skill>): Promise<Skill | undefined> {
    const skill = this.skills.get(id);
    if (!skill) return undefined;
    
    const updatedSkill = { ...skill, ...skillData };
    this.skills.set(id, updatedSkill);
    return updatedSkill;
  }
  
  async deleteSkill(id: number): Promise<boolean> {
    return this.skills.delete(id);
  }

  // Career methods
  async getCareers(): Promise<Career[]> {
    return Array.from(this.careers.values());
  }

  async getCareer(id: number): Promise<Career | undefined> {
    return this.careers.get(id);
  }

  async createCareer(career: InsertCareer): Promise<Career> {
    const id = this.currentIds.career++;
    const newCareer: Career = { ...career, id };
    this.careers.set(id, newCareer);
    return newCareer;
  }

  // Company methods
  async getCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  async getCompany(id: number): Promise<Company | undefined> {
    return this.companies.get(id);
  }

  async createCompany(company: InsertCompany): Promise<Company> {
    const id = this.currentIds.company++;
    const newCompany: Company = { ...company, id };
    this.companies.set(id, newCompany);
    return newCompany;
  }

  // Opportunity methods
  async getOpportunities(): Promise<Opportunity[]> {
    return Array.from(this.opportunities.values());
  }

  async getOpportunity(id: number): Promise<Opportunity | undefined> {
    return this.opportunities.get(id);
  }

  async createOpportunity(opportunity: InsertOpportunity): Promise<Opportunity> {
    const id = this.currentIds.opportunity++;
    const newOpportunity: Opportunity = { ...opportunity, id };
    this.opportunities.set(id, newOpportunity);
    return newOpportunity;
  }
  
  async getOpportunitiesByCompany(companyId: number): Promise<Opportunity[]> {
    return Array.from(this.opportunities.values()).filter(
      (opportunity) => opportunity.companyId === companyId
    );
  }

  // Achievement methods
  async getAchievements(userId: number): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(
      (achievement) => achievement.userId === userId
    );
  }

  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const id = this.currentIds.achievement++;
    const now = new Date();
    const newAchievement: Achievement = { ...achievement, id, earnedAt: now };
    this.achievements.set(id, newAchievement);
    return newAchievement;
  }

  // Badge methods
  async getBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }

  async getBadge(id: number): Promise<Badge | undefined> {
    return this.badges.get(id);
  }

  async createBadge(badge: InsertBadge): Promise<Badge> {
    const id = this.currentIds.badge++;
    const newBadge: Badge = { ...badge, id };
    this.badges.set(id, newBadge);
    return newBadge;
  }

  // User Badge methods
  async getUserBadges(userId: number): Promise<(UserBadge & { badge: Badge })[]> {
    const userBadges = Array.from(this.userBadges.values()).filter(
      (userBadge) => userBadge.userId === userId
    );
    
    return userBadges.map(userBadge => {
      const badge = this.badges.get(userBadge.badgeId)!;
      return { ...userBadge, badge };
    });
  }

  async createUserBadge(userBadge: InsertUserBadge): Promise<UserBadge> {
    const id = this.currentIds.userBadge++;
    const now = new Date();
    const newUserBadge: UserBadge = { ...userBadge, id, earnedAt: now };
    this.userBadges.set(id, newUserBadge);
    return newUserBadge;
  }

  // Career Path methods
  async getCareerPath(userId: number): Promise<CareerPath | undefined> {
    return Array.from(this.careerPaths.values()).find(
      (careerPath) => careerPath.userId === userId
    );
  }

  async createCareerPath(careerPath: InsertCareerPath): Promise<CareerPath> {
    const id = this.currentIds.careerPath++;
    const newCareerPath: CareerPath = { ...careerPath, id };
    this.careerPaths.set(id, newCareerPath);
    return newCareerPath;
  }
  
  async updateCareerPath(id: number, careerPathData: Partial<CareerPath>): Promise<CareerPath | undefined> {
    const careerPath = this.careerPaths.get(id);
    if (!careerPath) return undefined;
    
    const updatedCareerPath = { ...careerPath, ...careerPathData };
    this.careerPaths.set(id, updatedCareerPath);
    return updatedCareerPath;
  }

  // AI Clone methods
  async getAiClone(userId: number): Promise<AiClone | undefined> {
    return Array.from(this.aiClones.values()).find(
      (aiClone) => aiClone.userId === userId
    );
  }

  async createAiClone(aiClone: InsertAiClone): Promise<AiClone> {
    const id = this.currentIds.aiClone++;
    const now = new Date();
    const newAiClone: AiClone = { ...aiClone, id, lastUpdated: now };
    this.aiClones.set(id, newAiClone);
    return newAiClone;
  }
  
  async updateAiClone(id: number, aiCloneData: Partial<AiClone>): Promise<AiClone | undefined> {
    const aiClone = this.aiClones.get(id);
    if (!aiClone) return undefined;
    
    const now = new Date();
    const updatedAiClone = { ...aiClone, ...aiCloneData, lastUpdated: now };
    this.aiClones.set(id, updatedAiClone);
    return updatedAiClone;
  }

  // Chat Message methods
  async getChatMessages(userId: number): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).filter(
      (message) => message.userId === userId
    ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  async createChatMessage(chatMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentIds.chatMessage++;
    const now = new Date();
    const newMessage: ChatMessage = { ...chatMessage, id, timestamp: now };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }
}

export const storage = new MemStorage();
