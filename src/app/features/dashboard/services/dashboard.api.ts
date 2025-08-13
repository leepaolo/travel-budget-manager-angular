import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable, forkJoin, map } from 'rxjs';
import {
  IBudgetOverview,
  ICurrentTrip,
  IRecentExpense,
} from '@models/dashboard-overview.interface';
import { IBudget } from '@models/budget.interface';
import { DASHBOARD_OVERVIEW_MOCK } from '@mocks/dashboard-overview.mock';

@Injectable({ providedIn: 'root' })
export class DashboardApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;

  loadBudgetOverview(currentTripId = 1): Observable<IBudgetOverview> {
    const trip$ = this.http.get<ICurrentTrip>(
      `${this.apiUrl}/trips/${currentTripId}`
    );
    const expenses$ = this.http.get<IRecentExpense[]>(
      `${this.apiUrl}/expenses?tripId=${currentTripId}`
    );
    const budgets$ = this.http.get<IBudget[]>(
      `${this.apiUrl}/budgets?tripId=${currentTripId}`
    );

    return forkJoin({
      trip: trip$,
      expenses: expenses$,
      budgets: budgets$,
    }).pipe(
      map(({ trip, expenses, budgets }) => {
        const totalBudget = budgets.reduce(
          (sum, b) => sum + Number(b.amount || 0),
          0
        );
        const totalSpent = expenses.reduce(
          (sum, e) => sum + Number(e.amount || 0),
          0
        );
        const remaining = Math.max(0, totalBudget - totalSpent);
        const spentPercentage =
          totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
        const remainingPercentage = Math.max(0, 100 - spentPercentage);
        const isOverBudget = totalSpent > totalBudget;

        const currency =
          (budgets[0]?.currency as string | undefined) ||
          DASHBOARD_OVERVIEW_MOCK.budgetOverview.currency;

        return {
          totalBudget,
          totalSpent,
          remaining,
          currency,
          spentPercentage: Number(spentPercentage.toFixed(1)),
          remainingPercentage: Number(remainingPercentage.toFixed(1)),
          isOverBudget,
        } satisfies IBudgetOverview;
      })
    );
  }
}
