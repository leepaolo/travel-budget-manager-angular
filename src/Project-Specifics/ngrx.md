┌─────────────────────┐
│ COMPONENT │
│ budget-overview.ts │
│ │
│ ngOnInit() { │
│ dispatch( │
│ loadBudgetOverview│
│ ) │
│ } │
└──────────┬──────────┘
│ 1. Dispatch Action
▼
┌─────────────────────┐
│ ACTIONS │
│ dashboard.actions.ts│
│ │
│ loadBudgetOverview │
│ loadSuccess │
│ loadFailure │
└──────────┬──────────┘
│ 2. Action flows to...
▼
┌─────────────────────┐ ┌─────────────────────┐
│ EFFECTS │ │ API SERVICE │
│ dashboard.effects.ts│─────▶│ dashboard.api.ts │
│ │ 3. │ │
│ loadBudgetOverview$ │ HTTP │ loadBudgetOverview()│
│ - ofType() │ Call │ - GET trips │
│ - switchMap() │ │ - GET expenses │
│ - catchError() │◀─────│ - GET budgets │
└──────────┬──────────┘ 4. │ - Calculate totals │
│ Success/Error └─────────────────────┘
▼
┌─────────────────────┐
│ REDUCER │
│ dashboard.reducer.ts│
│ │
│ on(loadBudgetOver..)│
│ → loading: true │
│ on(loadSuccess..) │
│ → save data │
│ → loading: false │
└──────────┬──────────┘
│ 5. State Updated
▼
┌─────────────────────┐
│ STORE │
│ (NgRx Store) │
│ │
│ { │
│ budgetOverview: {} │
│ loading: false │
│ error: null │
│ } │
└──────────┬──────────┘
│ 6. State changes
▼
┌─────────────────────┐
│ SELECTORS │
│dashboard.selectors.ts│
│ │
│selectBudgetOverviewVm│
│ - combines state │
│ - memoized │
└──────────┬──────────┘
│ 7. Emits combined data
▼
┌─────────────────────┐
│ COMPONENT │
│ budget-overview.ts │
│ │
│ store.select() │
│ .subscribe(data => │
│ this.budgetOver.. │
│ this.loading = .. │
│ }) │
└─────────────────────┘
│ 8. UI Updates
▼
┌─────────────┐
│ UI │
│ TEMPLATE │
│ │
│ Shows: │
│ - Budget │
│ - Loading │
│ - Errors │
└─────────────┘

FLUSSO:

1. Component → Action (dispatch)
2. Action → Effects (ofType)
3. Effects → API Service (HTTP calls)
4. API Service → Effects (data/error)
5. Effects → Reducer (success/failure actions)
6. Reducer → Store (new state)
7. Store → Selectors (state changes)
8. Selectors → Component (subscribe)
9. Component → UI (template updates)
