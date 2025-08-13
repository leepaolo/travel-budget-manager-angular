import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { DashboardActions } from './dashboard.actions';
import { DashboardApiService } from '../../features/dashboard/services/dashboard.api';
import { catchError, map, of, switchMap } from 'rxjs';

@Injectable()
export class DashboardEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(DashboardApiService);

  loadBudgetOverview$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadBudgetOverview),
      switchMap(() =>
        this.api.loadBudgetOverview().pipe(
          map((budgetOverview) =>
            DashboardActions.loadBudgetOverviewSuccess({ budgetOverview })
          ),
          catchError((err) =>
            of(
              DashboardActions.loadBudgetOverviewFailure({
                error: err?.message ?? 'Unknown error',
              })
            )
          )
        )
      )
    )
  );
}
