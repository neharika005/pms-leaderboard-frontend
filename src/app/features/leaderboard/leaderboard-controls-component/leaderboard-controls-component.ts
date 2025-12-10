
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { FilterType, TimeWindow, SortColumn, SortDirection } from '../leaderboard.types';

@Component({
  selector: 'app-leaderboard-controls',
  standalone: true,
 imports: [NgFor, NgIf, NgClass],
  templateUrl: './leaderboard-controls-component.html',
})
export class LeaderboardControlsComponent {
  @Input() searchQuery = '';
  @Input() activeFilter: FilterType = 'All';
  @Input() timeWindow: TimeWindow = '1D';
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() sortColumn: SortColumn = null;
  @Input() sortDirection: SortDirection = 'desc';

  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<FilterType>();
  @Output() timeWindowChange = new EventEmitter<TimeWindow>();
  @Output() prevPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();
  @Output() sort = new EventEmitter<SortColumn>();

  filters: FilterType[] = ['All', 'Top 10', 'Top 50', 'My portfolios'];
  timeWindows: TimeWindow[] = ['1D', '1W', '1M', 'YTD'];

  get hasActiveFilters(): boolean {
    return (
      !!this.searchQuery ||
      this.activeFilter !== 'All' ||
      this.timeWindow !== '1D' ||
      this.sortColumn !== null
    );
  }
}
