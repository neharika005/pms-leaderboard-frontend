import { Component } from '@angular/core';

import { LeaderboardControlsComponent } from '../leaderboard-controls-component/leaderboard-controls-component';
import { LeaderboardTableComponent } from '../leaderboard-table-component/leaderboard-table-component';
import { FilterType, TimeWindow, SortColumn, SortDirection, Portfolio } from '../leaderboard.types';
import { HeaderBarComponent } from '../../../shared/components/header-bar/header-bar';

@Component({
  selector: 'app-leaderboard-page',
  standalone: true,
  imports: [HeaderBarComponent, LeaderboardControlsComponent, LeaderboardTableComponent],
  templateUrl: './leaderboard-page-component.html',
})
export class LeaderboardPageComponent {
 
  isPaused = false;
  lastUpdate = Date.now();

  searchQuery = '';
  activeFilter: FilterType = 'All';
  timeWindow: TimeWindow = '1D';
  currentPage = 1;
  totalPages = 4;
  sortColumn: SortColumn = null;
  sortDirection: SortDirection = 'desc';

  viewPortfolios: Portfolio[] = [
    {
      portfolioId: 'KAPPA-1JP1NH',
      rank: 1,
      compositeScore: 962.5,
      avgReturn: 25.04,
      sharpeRatio: 2.57,
      sortinoRatio: 3.38,
      updated: new Date(),
      isNewHigh: true,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'KAPPA-EF3E7R',
      rank: 2,
      compositeScore: 951.3,
      avgReturn: 25.10,
      sharpeRatio: 2.27,
      sortinoRatio: 2.78,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'BETA-3RGIDL',
      rank: 3,
      compositeScore: 916.0,
      avgReturn: 26.19,
      sharpeRatio: 2.44,
      sortinoRatio: 3.10,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'ALPHA-J2QH4I',
      rank: 4,
      compositeScore: 914.3,
      avgReturn: 21.54,
      sharpeRatio: 2.50,
      sortinoRatio: 2.98,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'OMEGA-38TG9M',
      rank: 5,
      compositeScore: 912.7,
      avgReturn: 26.12,
      sharpeRatio: 2.46,
      sortinoRatio: 3.12,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'BETA-7I8NDE',
      rank: 6,
      compositeScore: 861.9,
      avgReturn: 20.17,
      sharpeRatio: 2.30,
      sortinoRatio: 2.96,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'up',
      rankChange: 1,
    },
    {
      portfolioId: 'BETA-TE7BBN',
      rank: 7,
      compositeScore: 861.2,
      avgReturn: 22.0,
      sharpeRatio: 2.42,
      sortinoRatio: 3.02,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: true,
      rankMovement: 'down',
      rankChange: -1,
    },
    {
      portfolioId: 'DELTA-W69NO1',
      rank: 8,
      compositeScore: 855.5,
      avgReturn: 22.90,
      sharpeRatio: 2.10,
      sortinoRatio: 2.83,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'BETA-QPN8ZZ',
      rank: 9,
      compositeScore: 834.7,
      avgReturn: 21.69,
      sharpeRatio: 2.34,
      sortinoRatio: 2.48,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
    {
      portfolioId: 'THETA-Z476JZ',
      rank: 10,
      compositeScore: 826.5,
      avgReturn: 23.79,
      sharpeRatio: 2.10,
      sortinoRatio: 2.77,
      updated: new Date(),
      isNewHigh: false,
      hasDropped: false,
      rankMovement: 'stable',
      rankChange: 0,
    },
  ];


  onTogglePause() {
    this.isPaused = !this.isPaused;
  }

  onSearchChange(q: string) {
    this.searchQuery = q;
  }

  onFilterChange(f: FilterType) {
    this.activeFilter = f;
  }

  onTimeWindowChange(w: TimeWindow) {
    this.timeWindow = w;
  }

  onPrevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  onNextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  onReset() {
    this.searchQuery = '';
    this.activeFilter = 'All';
    this.timeWindow = '1D';
    this.sortColumn = null;
    this.sortDirection = 'desc';
    this.currentPage = 1;
  }

  onSort(column: SortColumn) {
    this.sortColumn = column;
  }
}
