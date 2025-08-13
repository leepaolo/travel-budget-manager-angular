import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopNavbar } from './shared/components/top-navbar/top-navbar';
import { DashboardOverview } from './features/dashboard/dashboard-overview/dashboard-overview';
import { TripsPlanner } from './features/trips/trips-planner/trips-planner';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TopNavbar, DashboardOverview, TripsPlanner],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('travel-budget-manager');
}
