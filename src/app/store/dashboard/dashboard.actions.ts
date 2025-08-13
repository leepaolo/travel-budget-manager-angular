import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { IBudgetOverview } from '@models/dashboard-overview.interface';

export const DashboardActions = createActionGroup({
  source: 'Dashboard',
  events: {
    'Load Budget Overview': emptyProps(),
    'Load Budget Overview Success': props<{
      budgetOverview: IBudgetOverview;
    }>(),
    'Load Budget Overview Failure': props<{ error: string }>(),
  },
});
