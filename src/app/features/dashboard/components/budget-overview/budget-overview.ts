import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import {} from 'rxjs';
import { IBudgetOverview } from '@models/dashboard-overview.interface';
import { Store } from '@ngrx/store';
import { DashboardActions } from '@store/dashboard/dashboard.actions';
import { selectBudgetOverviewVm } from '@store/dashboard/dashboard.selectors';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-budget-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './budget-overview.html',
  styles: ``,
})
export class BudgetOverview {
  public budgetOverview: IBudgetOverview | null = null;
  public loading = false;
  public error: string | null = null;
  private readonly destroyRef = inject(DestroyRef);
  constructor(private store: Store) {}

  // Gestito via NgRx Effects

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.loadBudgetOverview());
    this.store
      .select(selectBudgetOverviewVm)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ budgetOverview, loading, error }) => {
        this.budgetOverview = budgetOverview;
        this.loading = loading;
        this.error = error;
      });
  }
}
