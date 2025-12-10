
import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, map } from 'rxjs';
import { Portfolio, SortColumn, SortDirection, FilterType, TimeWindow } from '../../features/leaderboard/leaderboard.types';

@Injectable({ providedIn: 'root' })
export class PortfolioStreamService {
  private readonly _portfolios$ = new BehaviorSubject<Portfolio[]>(this.createInitialPortfolios());
  readonly portfolios$ = this._portfolios$.asObservable();

  constructor() {
    interval(250)
      .pipe(map(() => this.randomlyUpdatePortfolios(this._portfolios$.value)))
      .subscribe((updated) => this._portfolios$.next(updated));
  }

  private createInitialPortfolios(): Portfolio[] {
    const arr: Portfolio[] = [];
    for (let i = 1; i <= 100; i++) {
      arr.push({
        portfolioId: `PF-${String(i).padStart(4, '0')}`,
        rank: i,
        compositeScore: 500 + Math.random() * 400,
        avgReturn: (Math.random() - 0.5) * 10,
        sharpeRatio: 0.5 + Math.random() * 2,
        sortinoRatio: 0.8 + Math.random() * 2,
        updated: new Date(),
        rankMovement: 'stable',
        rankChange: 0,
      });
    }
    return arr;
  }

  private randomlyUpdatePortfolios(existing: Portfolio[]): Portfolio[] {
    const copy = existing.map((p) => ({ ...p, isNewHigh: false, hasDropped: false }));
    for (let i = 0; i < 5; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      const p = copy[idx];
      const oldScore = p.compositeScore;
      const delta = (Math.random() - 0.5) * 10;
      p.compositeScore = Math.max(0, p.compositeScore + delta);
      p.avgReturn = (Math.random() - 0.5) * 10;
      p.sharpeRatio = 0.5 + Math.random() * 2;
      p.sortinoRatio = 0.8 + Math.random() * 2;
      p.updated = new Date();
      if (p.compositeScore > oldScore) p.isNewHigh = true;
    }

    copy.sort((a, b) => b.compositeScore - a.compositeScore);
    copy.forEach((p, idx) => {
      const newRank = idx + 1;
      const old = existing.find((e) => e.portfolioId === p.portfolioId);
      if (old) {
        const diff = old.rank - newRank;
        p.rankMovement = diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable';
        p.rankChange = diff;
        if (diff < 0) p.hasDropped = true;
      }
      p.rank = newRank;
    });

    return copy;
  }

  applyClientSideView(
    all: Portfolio[],
    options: {
      searchQuery: string;
      filter: FilterType;
      timeWindow: TimeWindow;
      sortColumn: SortColumn;
      sortDirection: SortDirection;
      page: number;
      pageSize: number;
    },
  ): { items: Portfolio[]; totalPages: number } {
    let list = [...all];

    if (options.searchQuery) {
      const q = options.searchQuery.toLowerCase();
      list = list.filter((p) => p.portfolioId.toLowerCase().includes(q));
    }

    if (options.filter === 'Top 10') list = list.slice(0, 10);
    else if (options.filter === 'Top 50') list = list.slice(0, 50);

    if (options.sortColumn) {
      const col = options.sortColumn;
      list = list.sort((a, b) => {
        const av = a[col] as number;
        const bv = b[col] as number;
        return options.sortDirection === 'asc' ? av - bv : bv - av;
      });
    }

    const totalPages = Math.max(1, Math.ceil(list.length / options.pageSize));
    const start = (options.page - 1) * options.pageSize;
    const items = list.slice(start, start + options.pageSize);

    return { items, totalPages };
  }
}
