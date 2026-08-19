export type PlatformId = 
  | 'github' 
  | 'leetcode' 
  | 'codeforces' 
  | 'hackerrank' 
  | 'linkedin' 
  | 'kaggle' 
  | 'geeksforgeeks' 
  | 'gitlab' 
  | 'stackoverflow' 
  | 'devto' 
  | 'custom';

export interface UserProfile {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  location?: string;
  website?: string;
  email?: string;
  createdAt?: string;
}

export interface ConnectedAccount {
  id: string;
  userId: string;
  platform: PlatformId;
  username: string;
  profileUrl: string;
  avatarUrl?: string;
  isActive: boolean;
  lastSyncedAt?: string;
  status?: 'synced' | 'syncing' | 'error' | 'idle';
  errorMessage?: string;
}

export interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

export interface Repository {
  id: string | number;
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedDate: string;
  visibility: string;
  url: string;
  isPrivate: boolean;
}

export interface GitHubStats {
  id?: string;
  userId?: string;
  username: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  contributions: number;
  pullRequests: number;
  issues: number;
  commits: number;
  topLanguages: LanguageStat[];
  recentRepos: Repository[];
  contributionHistory?: { date: string; count: number }[];
  commitTrends?: { date: string; commits: number }[];
  lastUpdated: string;
}

export interface LeetCodeSubmission {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: string;
  status: string;
  lang: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export interface LeetCodeStats {
  id?: string;
  userId?: string;
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy?: number;
  totalMedium?: number;
  totalHard?: number;
  ranking: number;
  acceptanceRate: number;
  contestRating: number;
  contestsAttended: number;
  contestRatingHistory?: { contestTitle: string; rating: number; date: string }[];
  recentSubmissions: LeetCodeSubmission[];
  lastUpdated: string;
}

export interface ActivityItem {
  id: string;
  platform: PlatformId;
  type: string;
  title: string;
  description?: string;
  timestamp: string;
  url?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export interface Project {
  id: string;
  userId?: string;
  title: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  technologies: string[];
  status: 'In Progress' | 'Completed' | 'Archived';
  isFeatured: boolean;
  screenshotUrl?: string;
  createdAt: string;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  visibleWidgets: {
    github: boolean;
    leetcode: boolean;
    score: boolean;
    activity: boolean;
    charts: boolean;
    projects: boolean;
  };
}

export interface PlatformMetadata {
  id: PlatformId;
  name: string;
  category: 'code_hosting' | 'competitive_coding' | 'social' | 'blog' | 'data_science';
  description: string;
  placeholder: string;
  urlPattern: string;
  color: string;
  bgColor: string;
  isImplemented: boolean;
}

export interface DeveloperScore {
  totalScore: number;
  title: string;
  percentile: number;
  breakdown: {
    category: string;
    score: number;
    maxScore: number;
    description: string;
  }[];
}
