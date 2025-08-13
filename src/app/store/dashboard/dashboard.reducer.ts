import { createFeature, createReducer, on } from '@ngrx/store';
import { IBudgetOverview } from '@models/dashboard-overview.interface';
import { DashboardActions } from './dashboard.actions';

export const DASHBOARD_FEATURE_KEY = 'dashboard';

export interface DashboardState {
  budgetOverview: IBudgetOverview | null;
  loading: boolean;
  error: string | null;
}

export const initialState: DashboardState = {
  budgetOverview: null,
  loading: false,
  error: null,
};

export const dashboardFeature = createFeature({
  name: DASHBOARD_FEATURE_KEY,
  reducer: createReducer(
    initialState,
    on(DashboardActions.loadBudgetOverview, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(
      DashboardActions.loadBudgetOverviewSuccess,
      (state, { budgetOverview }) => ({
        ...state,
        budgetOverview,
        loading: false,
        error: null,
      })
    ),
    on(DashboardActions.loadBudgetOverviewFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    }))
  ),
});

export const {
  name: dashboardFeatureKey,
  reducer: dashboardReducer,
  selectBudgetOverview,
  selectLoading,
  selectError,
} = dashboardFeature;
