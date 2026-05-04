/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HabitType = 'health' | 'productivity' | 'mindfulness' | 'social';

export interface Habit {
  id: string;
  name: string;
  description: string;
  type: HabitType;
  frequency: 'daily' | 'weekly';
  goal: number; // e.g., 2000 for 2L of water
  currentValue: number;
  unit: string;
  streak: number;
  lastCompleted?: string; // ISO date
  icon: string;
}

export type StreakMaterial = 'legno' | 'bronzo' | 'argento' | 'oro' | 'diamante' | 'fuoco';

export interface AvatarState {
  level: number;
  exp: number;
  nextLevelExp: number;
  equipment: {
    head?: string;
    body?: string;
    feet?: string;
    weapon?: string;
  };
  stats: {
    strength: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
  };
}

export interface IslandState {
  bloomLevel: number; // 0 to 100
  weather: 'sunny' | 'cloudy' | 'foggy' | 'rainy';
  unlockedElements: string[]; // e.g., ['tree_1', 'pond', 'mountains']
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  lumines: number; // drops of light
  shields: number;
  avatar: AvatarState;
  island: IslandState;
  skillTree: {
    [skillId: string]: boolean;
  };
}
