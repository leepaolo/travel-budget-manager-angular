Project Scaffold Structure

travel-budget-manager/
├── 📁 src/
│ ├── 📁 app/
│ │ ├── 📁 core/ # Core services, guards, interceptors
│ │ │ ├── 📁 guards/
│ │ │ │ ├── auth.guard.ts
│ │ │ │ └── index.ts
│ │ │ ├── 📁 interceptors/
│ │ │ │ ├── auth.interceptor.ts
│ │ │ │ ├── error.interceptor.ts
│ │ │ │ └── index.ts
│ │ │ ├── 📁 services/
│ │ │ │ ├── api.service.ts
│ │ │ │ ├── auth.service.ts
│ │ │ │ ├── notification.service.ts
│ │ │ │ └── index.ts
│ │ │ └── 📁 config/
│ │ │ ├── app.config.ts
│ │ │ └── providers.ts
│ │ ├── 📁 shared/ # Shared standalone components
│ │ │ ├── 📁 components/
│ │ │ │ ├── 📁 loading-spinner/
│ │ │ │ │ ├── loading-spinner.component.ts
│ │ │ │ │ ├── loading-spinner.component.html
│ │ │ │ │ └── loading-spinner.component.scss
│ │ │ │ ├── 📁 confirm-dialog/
│ │ │ │ │ ├── confirm-dialog.component.ts
│ │ │ │ │ └── confirm-dialog.component.html
│ │ │ │ ├── 📁 expense-card/
│ │ │ │ ├── 📁 budget-chart/
│ │ │ │ └── 📁 form-controls/
│ │ │ ├── 📁 pipes/
│ │ │ │ ├── currency-convert.pipe.ts
│ │ │ │ └── date-format.pipe.ts
│ │ │ ├── 📁 directives/
│ │ │ │ └── auto-focus.directive.ts
│ │ │ └── 📁 utils/
│ │ │ ├── validators.ts
│ │ │ └── helpers.ts
│ │ ├── 📁 features/ # Feature-based standalone components
│ │ │ ├── 📁 auth/
│ │ │ │ ├── 📁 login/
│ │ │ │ │ ├── login.component.ts
│ │ │ │ │ ├── login.component.html
│ │ │ │ │ └── login.component.scss
│ │ │ │ ├── 📁 register/
│ │ │ │ │ ├── register.component.ts
│ │ │ │ │ └── register.component.html
│ │ │ │ └── 📁 services/
│ │ │ │ └── auth.service.ts
│ │ │ ├── 📁 dashboard/
│ │ │ │ ├── 📁 overview/
│ │ │ │ │ ├── dashboard-overview.component.ts
│ │ │ │ │ └── dashboard-overview.component.html
│ │ │ │ ├── 📁 budget-summary/
│ │ │ │ │ ├── budget-summary.component.ts
│ │ │ │ │ └── budget-summary.component.html
│ │ │ │ └── 📁 recent-expenses/
│ │ │ │ ├── recent-expenses.component.ts
│ │ │ │ └── recent-expenses.component.html
│ │ │ ├── 📁 trips/
│ │ │ │ ├── 📁 trip-list/
│ │ │ │ │ ├── trip-list.component.ts
│ │ │ │ │ └── trip-list.component.html
│ │ │ │ ├── 📁 trip-form/
│ │ │ │ │ ├── trip-form.component.ts
│ │ │ │ │ └── trip-form.component.html
│ │ │ │ ├── 📁 trip-details/
│ │ │ │ │ ├── trip-details.component.ts
│ │ │ │ │ └── trip-details.component.html
│ │ │ │ ├── 📁 budget-planner/
│ │ │ │ │ ├── budget-planner.component.ts
│ │ │ │ │ └── budget-planner.component.html
│ │ │ │ └── 📁 services/
│ │ │ │ └── trip.service.ts
│ │ │ ├── 📁 expenses/
│ │ │ │ ├── 📁 expense-list/
│ │ │ │ │ ├── expense-list.component.ts
│ │ │ │ │ └── expense-list.component.html
│ │ │ │ ├── 📁 expense-form/
│ │ │ │ │ ├── expense-form.component.ts
│ │ │ │ │ └── expense-form.component.html
│ │ │ │ ├── 📁 expense-filter/
│ │ │ │ │ ├── expense-filter.component.ts
│ │ │ │ │ └── expense-filter.component.html
│ │ │ │ ├── 📁 receipt-upload/
│ │ │ │ │ ├── receipt-upload.component.ts
│ │ │ │ │ └── receipt-upload.component.html
│ │ │ │ └── 📁 services/
│ │ │ │ └── expense.service.ts
│ │ │ ├── 📁 analytics/
│ │ │ │ ├── 📁 spending-charts/
│ │ │ │ │ ├── spending-charts.component.ts
│ │ │ │ │ └── spending-charts.component.html
│ │ │ │ ├── 📁 budget-analysis/
│ │ │ │ │ ├── budget-analysis.component.ts
│ │ │ │ │ └── budget-analysis.component.html
│ │ │ │ └── 📁 export-data/
│ │ │ │ ├── export-data.component.ts
│ │ │ │ └── export-data.component.html
│ │ │ └── 📁 settings/
│ │ │ ├── 📁 profile/
│ │ │ │ ├── profile.component.ts
│ │ │ │ └── profile.component.html
│ │ │ ├── 📁 preferences/
│ │ │ │ ├── preferences.component.ts
│ │ │ │ └── preferences.component.html
│ │ │ └── 📁 categories/
│ │ │ ├── categories.component.ts
│ │ │ └── categories.component.html
│ │ ├── 📁 store/ # NgRx Store (v18 compatible)
│ │ │ ├── 📁 auth/
│ │ │ │ ├── auth.actions.ts
│ │ │ │ ├── auth.effects.ts
│ │ │ │ ├── auth.reducer.ts
│ │ │ │ ├── auth.selectors.ts
│ │ │ │ └── index.ts
│ │ │ ├── 📁 trips/
│ │ │ │ ├── trip.actions.ts
│ │ │ │ ├── trip.effects.ts
│ │ │ │ ├── trip.reducer.ts
│ │ │ │ ├── trip.selectors.ts
│ │ │ │ └── index.ts
│ │ │ ├── 📁 expenses/
│ │ │ │ ├── expense.actions.ts
│ │ │ │ ├── expense.effects.ts
│ │ │ │ ├── expense.reducer.ts
│ │ │ │ ├── expense.selectors.ts
│ │ │ │ └── index.ts
│ │ │ ├── 📁 ui/
│ │ │ │ ├── ui.actions.ts
│ │ │ │ ├── ui.reducer.ts
│ │ │ │ ├── ui.selectors.ts
│ │ │ │ └── index.ts
│ │ │ ├── app.state.ts
│ │ │ └── index.ts
│ │ ├── 📁 models/ # TypeScript interfaces
│ │ │ ├── user.interface.ts
│ │ │ ├── trip.interface.ts
│ │ │ ├── expense.interface.ts
│ │ │ ├── category.interface.ts
│ │ │ ├── api-response.interface.ts
│ │ │ └── index.ts
│ │ ├── 📁 layout/ # Layout standalone components
│ │ │ ├── 📁 header/
│ │ │ │ ├── header.component.ts
│ │ │ │ └── header.component.html
│ │ │ ├── 📁 sidebar/
│ │ │ │ ├── sidebar.component.ts
│ │ │ │ └── sidebar.component.html
│ │ │ ├── 📁 footer/
│ │ │ │ ├── footer.component.ts
│ │ │ │ └── footer.component.html
│ │ │ └── 📁 main-layout/
│ │ │ ├── main-layout.component.ts
│ │ │ └── main-layout.component.html
│ │ ├── app.routes.ts # Standalone routing
│ │ ├── app.component.ts # Root standalone component
│ │ ├── app.component.html
│ │ ├── app.component.scss
│ │ ├── app.config.ts # Bootstrap configuration
│ │ └── main.ts # Bootstrap application
│ ├── 📁 assets/
│ │ ├── 📁 images/
│ │ ├── 📁 icons/
│ │ └── 📁 i18n/
│ ├── 📁 environments/
│ │ ├── environment.ts
│ │ └── environment.prod.ts
│ └── 📁 styles/
│ ├── \_variables.scss
│ ├── \_mixins.scss
│ └── styles.scss
├── 📁 backend/ # json-server setup
│ ├── db.json
│ ├── routes.json
│ ├── middlewares.js
│ └── server.js
├── package.json
├── angular.json
├── tsconfig.json
└── README.md
