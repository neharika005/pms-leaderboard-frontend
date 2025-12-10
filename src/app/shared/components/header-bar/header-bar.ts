import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, computed } from '@angular/core';

@Component({
  selector: 'app-header-bar',
  standalone: true,
  imports: [NgIf],
  templateUrl: './header-bar.html',
})
export class HeaderBarComponent {
  @Input({ required: true }) lastUpdate!: number;
  @Input({ required: true }) isPaused!: boolean;
  @Output() togglePause = new EventEmitter<void>();

  timeSinceUpdate = computed(() => {
    const diff = Date.now() - this.lastUpdate;
    if (diff < 1000) return `${diff} ms ago`;
    return `${Math.floor(diff / 1000)}s ago`;
  });

  onTogglePause() {
    this.togglePause.emit();
  }
}
