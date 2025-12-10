import { Component, Input } from '@angular/core';
import { NgFor, NgIf, NgClass, DecimalPipe } from '@angular/common';
import { Portfolio, SortColumn, SortDirection } from '../leaderboard.types';

@Component({
  selector: 'app-leaderboard-table',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, DecimalPipe],
  templateUrl: './leaderboard-table-component.html',
})
export class LeaderboardTableComponent {
  @Input() portfolios: Portfolio[] = [];
  @Input() isPaused = false;
  @Input() sortColumn: SortColumn = null;
  @Input() sortDirection: SortDirection = 'desc';
  @Input() onSort!: (column: SortColumn) => void;

  copiedId: string | null = null;

  handleCopyId(id: string) {
    navigator.clipboard.writeText(id);
    this.copiedId = id;
    setTimeout(() => (this.copiedId = null), 2000);
  }

  getRankBadge(rank: number) {
    if (rank === 1) return { icon: '🥇', color: 'bg-amber-100 text-amber-900 border-amber-300' };
    if (rank === 2) return { icon: '🥈', color: 'bg-slate-200 text-slate-900 border-slate-400' };
    if (rank === 3) return { icon: '🥉', color: 'bg-orange-100 text-orange-900 border-orange-300' };
    return null;
  }

  scorePercentage(score: number): number {
    return Math.min(100, (score / 1000) * 100);
  }

  formatTime(date: Date): string {
    const d = new Date(date);
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    const s = String(d.getSeconds()).padStart(2, '0');
    const ms = String(d.getMilliseconds()).padStart(3, '0');
    return `${h}:${m}:${s}.${ms}`;
  }

  isSorted(column: SortColumn) {
    return this.sortColumn === column;
  }
}
