// src/app/features/leaderboard/leaderboard.types.ts
export type FilterType = 'All' | 'Top 10' | 'Top 50' | 'My portfolios';
export type TimeWindow = '1D' | '1W' | '1M' | 'YTD';
export type SortColumn = 'avgReturn' | 'sharpeRatio' | 'sortinoRatio' | null;
export type SortDirection = 'asc' | 'desc';

export interface Portfolio {
  portfolioId: string;
  rank: number;
  compositeScore: number;
  avgReturn: number;
  sharpeRatio: number;
  sortinoRatio: number;
  updated: Date;
  isNewHigh?: boolean;
  hasDropped?: boolean;
  rankMovement?: 'up' | 'down' | 'stable';
  rankChange?: number;
}
