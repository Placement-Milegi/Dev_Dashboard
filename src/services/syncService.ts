import { GitHubStats, LeetCodeStats, DeveloperScore, ConnectedAccount, ActivityItem } from '@/types';
import { fetchGitHubStats, fetchGitHubEvents } from './githubService';
import { fetchLeetCodeStats, fetchLeetCodeEvents } from './leetcodeService';

export function calculateDeveloperScore(
  github?: GitHubStats | null,
  leetcode?: LeetCodeStats | null
): DeveloperScore {
  let totalScore = 0;

  // 1. GitHub Code Activity (Max 300 pts)
  const reposPts = Math.min((github?.publicRepos || 0) * 12, 100);
  const commitsPts = Math.min((github?.commits || 0) * 0.8, 120);
  const starPts = Math.min((github?.totalStars || 0) * 5, 80);
  const githubScore = Math.round(reposPts + commitsPts + starPts);

  // 2. Problem Solving & Algorithms (Max 350 pts)
  const easyPts = (leetcode?.easySolved || 0) * 0.5;
  const medPts = (leetcode?.mediumSolved || 0) * 1.2;
  const hardPts = (leetcode?.hardSolved || 0) * 3.0;
  const contestPts = leetcode?.contestRating ? Math.max((leetcode.contestRating - 1400) * 0.3, 0) : 0;
  const leetcodeScore = Math.min(Math.round(easyPts + medPts + hardPts + contestPts), 350);

  // 3. Open Source & Community (Max 180 pts)
  const followersPts = Math.min((github?.followers || 0) * 2, 60);
  const prsPts = Math.min((github?.pullRequests || 0) * 6, 70);
  const forksPts = Math.min((github?.totalForks || 0) * 4, 50);
  const communityScore = Math.round(followersPts + prsPts + forksPts);

  // 4. Consistency & Breadth (Max 170 pts)
  const langCount = github?.topLanguages?.length || 0;
  const langPts = Math.min(langCount * 20, 80);
  const streakPts = Math.min((github?.contributions || 100) * 0.2, 90);
  const consistencyScore = Math.round(langPts + streakPts);

  totalScore = Math.min(githubScore + leetcodeScore + communityScore + consistencyScore, 1000);

  let title = 'Code Explorer';
  let percentile = 60;

  if (totalScore >= 850) {
    title = 'Principal Architect';
    percentile = 99;
  } else if (totalScore >= 700) {
    title = 'Senior Systems Engineer';
    percentile = 94;
  } else if (totalScore >= 500) {
    title = 'Full-Stack Developer';
    percentile = 82;
  } else if (totalScore >= 300) {
    title = 'Active Programmer';
    percentile = 70;
  }

  return {
    totalScore,
    title,
    percentile,
    breakdown: [
      {
        category: 'GitHub Repository & Commit Growth',
        score: githubScore,
        maxScore: 300,
        description: 'Calculated from public repositories, commit history, and star metrics.',
      },
      {
        category: 'LeetCode Problem Solving & Contests',
        score: leetcodeScore,
        maxScore: 350,
        description: 'Weighted by problem difficulty (Easy: 0.5pt, Med: 1.2pt, Hard: 3pt) & contest rating.',
      },
      {
        category: 'Open Source Impact & Community',
        score: communityScore,
        maxScore: 180,
        description: 'Measures pull requests merged, repository forks, and community followers.',
      },
      {
        category: 'Language Diversity & Consistency',
        score: consistencyScore,
        maxScore: 170,
        description: 'Based on technology stack variety and annual contribution activity.',
      },
    ],
  };
}

export async function syncAllAccounts(
  accounts: ConnectedAccount[]
): Promise<{
  githubStats?: GitHubStats;
  leetcodeStats?: LeetCodeStats;
  activities: ActivityItem[];
}> {
  let githubStats: GitHubStats | undefined;
  let leetcodeStats: LeetCodeStats | undefined;
  const allActivities: ActivityItem[] = [];

  const ghAccount = accounts.find((a) => a.platform === 'github' && a.isActive);
  if (ghAccount) {
    try {
      githubStats = await fetchGitHubStats(ghAccount.username, true);
      const ghEvents = await fetchGitHubEvents(ghAccount.username);
      allActivities.push(...ghEvents);
    } catch (e) {
      console.warn('GitHub sync failed:', e);
    }
  }

  const lcAccount = accounts.find((a) => a.platform === 'leetcode' && a.isActive);
  if (lcAccount) {
    try {
      leetcodeStats = await fetchLeetCodeStats(lcAccount.username, true);
      const lcEvents = await fetchLeetCodeEvents(lcAccount.username);
      allActivities.push(...lcEvents);
    } catch (e) {
      console.warn('LeetCode sync failed:', e);
    }
  }

  // Sort activities by timestamp descending
  allActivities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return {
    githubStats,
    leetcodeStats,
    activities: allActivities,
  };
}
