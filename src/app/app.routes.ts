// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LeaderboardPageComponent } from './features/leaderboard/leaderboard-page-component/leaderboard-page-component';

export const routes: Routes = [
  { path: '', component: LeaderboardPageComponent },
];
