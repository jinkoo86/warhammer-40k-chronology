import type { FactionGuide } from '../types/schema';

export const FACTION_GUIDES: (FactionGuide & {
  coreArc: string[];
  startId?: string;
  parentLineage?: string;
  regex?: RegExp;
  zhName?: string;
  zhVibe?: string;
  zhTagline?: string;
  zhOverview?: string;
})[];
