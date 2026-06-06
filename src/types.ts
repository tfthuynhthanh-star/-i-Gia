/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type WorldGenre = 'fantasy' | 'scifi' | 'cyberpunk' | 'steampunk' | 'xianxia' | 'apocalypse';

export interface Faction {
  id: string;
  name: string;
  description: string;
  leader: string;
  alignment: 'Holy' | 'Neutral' | 'Dark' | 'Tech' | 'Chaos';
  powerLevel: number; // 1 to 100
  crestEmoji: string; // Emoji representing their flag/crest
  baseLocationName: string;
  coordinates: { x: number; y: number }; // 0 to 100 grid
}

export interface Landmark {
  id: string;
  name: string;
  type: 'City' | 'Mountain' | 'Lake' | 'Tower' | 'Ruins' | 'Abyss';
  description: string;
  coordinates: { x: number; y: number }; // 0 to 100 grid
}

export interface HistoricalEvent {
  year: string;
  title: string;
  description: string;
}

export interface MagicItem {
  name: string;
  rarity: 'Legendary' | 'Epic' | 'Rare' | 'Common';
  description: string;
  ability: string;
}

export interface CustomCharacter {
  name: string;
  setting: string;
  description: string;
  skills: string[];
  roleInWorld: string;
}

export interface InteractiveWorld {
  name: string;
  genre: WorldGenre;
  subtitle: string;
  description: string;
  loreOverview: string;
  creationTimeStr: string;
  history: HistoricalEvent[];
  factions: Faction[];
  landmarks: Landmark[];
  magicItems: MagicItem[];
  dominantRaces: string[];
  mapThemeColor: string; // Theme hex code
  customCharacter?: CustomCharacter;
  difficulty?: string;
}
