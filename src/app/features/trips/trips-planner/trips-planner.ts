import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BudgetBreakdown } from '../components/budget-breakdown/budget-breakdown';
import { Destinations } from '../components/destinations/destinations';
import { SuggestedActivities } from '../components/suggested-activities/suggested-activities';

@Component({
  selector: 'app-trips-planner',
  standalone: true,
  imports: [CommonModule, BudgetBreakdown, Destinations, SuggestedActivities],
  templateUrl: './trips-planner.html',
  styles: ``,
})
export class TripsPlanner {}
