import { createSelector } from '@ngrx/store';
import { dashboardFeature } from './dashboard.reducer';

export const selectDashboardState = dashboardFeature.selectDashboardState;
export const selectBudgetOverviewVm = createSelector(
  dashboardFeature.selectBudgetOverview,
  dashboardFeature.selectLoading,
  dashboardFeature.selectError,
  (budgetOverview, loading, error) => ({ budgetOverview, loading, error })
);
