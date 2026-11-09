/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type OutageCategory = 'aware' | 'prepare' | 'care';

export type PriorityTier = 'Critical' | 'High' | 'Recommended';
export type CostTier = 'Free' | 'Low £' | 'Low–mod £' | 'Mod ££' | 'Varies';

export interface TrackerItem {
  id: string;
  day: 1 | 2 | 3;
  category: OutageCategory;
  categoryLabel: string;
  title: string;
  whyItMatters: string;
  priority: PriorityTier;
  cost: CostTier;
  points: number;
  priorityHouseholdNeed?: boolean;
}

export interface HouseholdProfile {
  size: number;
  circumstances: string[]; // e.g. "I live alone", "I am over 65", etc.
}

export interface CategoryScore {
  category: OutageCategory;
  label: string;
  checked: number;
  total: number;
  percentage: number;
}

export interface DiagnosticResult {
  title: string;
  badgeColor: string;
  description: string;
  level: 'action_needed' | 'moderate' | 'strong';
}

export interface TailoredAlert {
  type: string;
  message: string;
  actionText: string;
  actionId?: string;
}

export interface ScoreReport {
  score: number;
  totalPoints: number;
  maxPoints: number;
  daysResilience: number;
  daysLabel: string;
  daysSummary: string;
  diagnostic: DiagnosticResult;
  categories: CategoryScore[];
  strengths: TrackerItem[];
  gaps: TrackerItem[];
  highestImpactGap?: TrackerItem;
  tailoredAlerts: TailoredAlert[];
}
