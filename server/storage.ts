import { db } from "../db/index";
import { 
  users, 
  profile, 
  projects, 
  skills,
  type User, 
  type InsertUser,
  type Profile,
  type InsertProfile,
  type UpdateProfile,
  type Project,
  type InsertProject,
  type Skill,
  type InsertSkill
} from "../shared/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profileData: UpdateProfile): Promise<Profile>;
  
  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  getAllSkills(): Promise<Skill[]>;
  getSkill(id: string): Promise<Skill | undefined>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: string, skill: Partial<InsertSkill>): Promise<Skill | undefined>;
  deleteSkill(id: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getProfile(): Promise<Profile | undefined> {
    const result = await db.select().from(profile).limit(1);
    return result[0];
  }

  async updateProfile(profileData: UpdateProfile): Promise<Profile> {
    const existing = await this.getProfile();
    
    if (existing) {
      const result = await db.update(profile)
        .set({ ...profileData, updatedAt: new Date() })
        .where(eq(profile.id, existing.id))
        .returning();
      return result[0];
    } else {
      const result = await db.insert(profile).values(profileData as InsertProfile).returning();
      return result[0];
    }
  }

  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(projects.order);
  }

  async getProject(id: string): Promise<Project | undefined> {
    const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    return result[0];
  }

  async createProject(project: InsertProject): Promise<Project> {
    const result = await db.insert(projects).values(project).returning();
    return result[0];
  }

  async updateProject(id: string, projectData: Partial<InsertProject>): Promise<Project | undefined> {
    const result = await db.update(projects)
      .set(projectData)
      .where(eq(projects.id, id))
      .returning();
    return result[0];
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id)).returning();
    return result.length > 0;
  }

  async getAllSkills(): Promise<Skill[]> {
    return await db.select().from(skills).orderBy(skills.order);
  }

  async getSkill(id: string): Promise<Skill | undefined> {
    const result = await db.select().from(skills).where(eq(skills.id, id)).limit(1);
    return result[0];
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const result = await db.insert(skills).values(skill).returning();
    return result[0];
  }

  async updateSkill(id: string, skillData: Partial<InsertSkill>): Promise<Skill | undefined> {
    const result = await db.update(skills)
      .set(skillData)
      .where(eq(skills.id, id))
      .returning();
    return result[0];
  }

  async deleteSkill(id: string): Promise<boolean> {
    const result = await db.delete(skills).where(eq(skills.id, id)).returning();
    return result.length > 0;
  }
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private profileData: Profile | undefined;
  private projectsData: Map<string, Project>;
  private skillsData: Map<string, Skill>;

  constructor() {
    this.users = new Map();
    this.projectsData = new Map();
    this.skillsData = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profileData;
  }

  async updateProfile(profileData: InsertProfile): Promise<Profile> {
    const id = this.profileData?.id || randomUUID();
    this.profileData = { 
      ...profileData, 
      id, 
      updatedAt: new Date(),
      githubUrl: profileData.githubUrl ?? null,
      linkedinUrl: profileData.linkedinUrl ?? null,
      profileImageUrl: profileData.profileImageUrl ?? null,
      cvUrl: profileData.cvUrl ?? null
    };
    return this.profileData;
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projectsData.values()).sort((a, b) => 
      Number(a.order) - Number(b.order)
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projectsData.get(id);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const id = randomUUID();
    const newProject: Project = { 
      ...project, 
      id, 
      createdAt: new Date(),
      liveUrl: project.liveUrl ?? null,
      githubUrl: project.githubUrl ?? null,
      order: project.order ?? '0'
    };
    this.projectsData.set(id, newProject);
    return newProject;
  }

  async updateProject(id: string, projectData: Partial<InsertProject>): Promise<Project | undefined> {
    const existing = this.projectsData.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...projectData };
    this.projectsData.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projectsData.delete(id);
  }

  async getAllSkills(): Promise<Skill[]> {
    return Array.from(this.skillsData.values()).sort((a, b) => 
      Number(a.order) - Number(b.order)
    );
  }

  async getSkill(id: string): Promise<Skill | undefined> {
    return this.skillsData.get(id);
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const newSkill: Skill = { 
      ...skill, 
      id,
      order: skill.order ?? '0'
    };
    this.skillsData.set(id, newSkill);
    return newSkill;
  }

  async updateSkill(id: string, skillData: Partial<InsertSkill>): Promise<Skill | undefined> {
    const existing = this.skillsData.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...skillData };
    this.skillsData.set(id, updated);
    return updated;
  }

  async deleteSkill(id: string): Promise<boolean> {
    return this.skillsData.delete(id);
  }
}

export const storage = new DbStorage();
