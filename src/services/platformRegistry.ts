import { PlatformId, PlatformMetadata } from '@/types';

export const PLATFORMS: Record<PlatformId, PlatformMetadata> = {
  github: {
    id: 'github',
    name: 'GitHub',
    category: 'code_hosting',
    description: 'Repositories, open-source contributions, stars & commit history',
    placeholder: 'e.g. torvalds',
    urlPattern: 'https://github.com/{username}',
    color: '#2ea44f',
    bgColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    isImplemented: true,
  },
  leetcode: {
    id: 'leetcode',
    name: 'LeetCode',
    category: 'competitive_coding',
    description: 'Problem solving stats, easy/medium/hard breakdown, contest ratings',
    placeholder: 'e.g. neetcode',
    urlPattern: 'https://leetcode.com/u/{username}',
    color: '#ffa116',
    bgColor: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    isImplemented: true,
  },
  codeforces: {
    id: 'codeforces',
    name: 'Codeforces',
    category: 'competitive_coding',
    description: 'Competitive programming rating, rank title & contest performance',
    placeholder: 'e.g. tourist',
    urlPattern: 'https://codeforces.com/profile/{username}',
    color: '#1f8acb',
    bgColor: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
    isImplemented: false,
  },
  hackerrank: {
    id: 'hackerrank',
    name: 'HackerRank',
    category: 'competitive_coding',
    description: 'Badges, domain stars, problem solving certificates',
    placeholder: 'e.g. alex_dev',
    urlPattern: 'https://www.hackerrank.com/profile/{username}',
    color: '#2ec4b6',
    bgColor: 'bg-teal-500/10 text-teal-500 border-teal-500/20',
    isImplemented: false,
  },
  gitlab: {
    id: 'gitlab',
    name: 'GitLab',
    category: 'code_hosting',
    description: 'Merge requests, public repositories, and commit streaks',
    placeholder: 'e.g. gitlab_user',
    urlPattern: 'https://gitlab.com/{username}',
    color: '#fc6d26',
    bgColor: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    isImplemented: false,
  },
  kaggle: {
    id: 'kaggle',
    name: 'Kaggle',
    category: 'data_science',
    description: 'Data science rank, notebook awards, competition medals',
    placeholder: 'e.g. ggrandturk',
    urlPattern: 'https://www.kaggle.com/{username}',
    color: '#20beff',
    bgColor: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    isImplemented: false,
  },
  geeksforgeeks: {
    id: 'geeksforgeeks',
    name: 'GeeksforGeeks',
    category: 'competitive_coding',
    description: 'Coding score, monthly streak, articles published',
    placeholder: 'e.g. gfg_handle',
    urlPattern: 'https://auth.geeksforgeeks.org/user/{username}',
    color: '#2f8d46',
    bgColor: 'bg-green-500/10 text-green-500 border-green-500/20',
    isImplemented: false,
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    category: 'social',
    description: 'Professional background, career headline and network presence',
    placeholder: 'e.g. in/john-doe',
    urlPattern: 'https://linkedin.com/in/{username}',
    color: '#0a66c2',
    bgColor: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    isImplemented: false,
  },
  stackoverflow: {
    id: 'stackoverflow',
    name: 'Stack Overflow',
    category: 'social',
    description: 'Reputation score, top answer tags, silver & gold badges',
    placeholder: 'e.g. 1234567',
    urlPattern: 'https://stackoverflow.com/users/{username}',
    color: '#f48024',
    bgColor: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    isImplemented: false,
  },
  devto: {
    id: 'devto',
    name: 'Dev.to',
    category: 'blog',
    description: 'Technical articles, total post reactions, follower count',
    placeholder: 'e.g. dev_author',
    urlPattern: 'https://dev.to/{username}',
    color: '#0a0a0a',
    bgColor: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
    isImplemented: false,
  },
  custom: {
    id: 'custom',
    name: 'Custom Profile',
    category: 'social',
    description: 'Personal blog, portfolio, or custom external developer URL',
    placeholder: 'e.g. portfolio_url',
    urlPattern: '{username}',
    color: '#8b5cf6',
    bgColor: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    isImplemented: true,
  },
};

export function getPlatformMeta(id: PlatformId): PlatformMetadata {
  return PLATFORMS[id] || {
    id,
    name: id.toUpperCase(),
    category: 'social',
    description: 'Developer Profile',
    placeholder: 'Username',
    urlPattern: 'https://{username}',
    color: '#6366f1',
    bgColor: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    isImplemented: false,
  };
}

export function formatProfileUrl(platform: PlatformId, username: string): string {
  const meta = getPlatformMeta(platform);
  if (username.startsWith('http://') || username.startsWith('https://')) {
    return username;
  }
  return meta.urlPattern.replace('{username}', username);
}

export function validateUsername(platform: PlatformId, username: string): { valid: boolean; message?: string } {
  const trimmed = username.trim();
  if (!trimmed) {
    return { valid: false, message: 'Username cannot be empty' };
  }
  if (platform === 'github' && !/^[a-zA-Z0-9-]{1,39}$/.test(trimmed)) {
    return { valid: false, message: 'Invalid GitHub username format (alphanumeric & single hyphens)' };
  }
  if (platform === 'leetcode' && !/^[a-zA-Z0-9_-]{3,30}$/.test(trimmed)) {
    return { valid: false, message: 'Invalid LeetCode username format' };
  }
  return { valid: true };
}
