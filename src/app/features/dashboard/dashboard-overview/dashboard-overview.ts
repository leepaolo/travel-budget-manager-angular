import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { BudgetOverview } from '../components/budget-overview/budget-overview';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, BudgetOverview],
  templateUrl: './dashboard-overview.html',
})
export class DashboardOverview {}
