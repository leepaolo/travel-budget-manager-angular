// ====================================================================
// DASHBOARD OVERVIEW INTERFACES
// ====================================================================

/**
 * Main interface for dashboard overview data
 * Contains all the data needed for the dashboard components
 */
export interface IDashboardOverview {
  currentTrip: ICurrentTrip | null;
  budgetOverview: IBudgetOverview;
  categorySpending: ICategorySpending[];
  recentExpenses: IRecentExpense[];
  userInfo: IUserInfo;
  notifications: INotification[];
}

/**
 * Current trip information displayed in banner
 */
export interface ICurrentTrip {
  id: number;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'planned' | 'completed';
  daysElapsed: number;
  totalDays: number;
}

/**
 * Budget overview for the three cards: Budget, Spent, Remaining
 */
export interface IBudgetOverview {
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  currency: string;
  spentPercentage: number;
  remainingPercentage: number;
  isOverBudget: boolean;
}

/**
 * Category spending for the progress chart section
 */
export interface ICategorySpending {
  categoryId: number;
  categoryName: string;
  icon: string;
  color: string;
  budgetedAmount: number;
  spentAmount: number;
  percentage: number;
  isOverBudget: boolean;
}

/**
 * Recent expense item for the expenses list
 */
export interface IRecentExpense {
  id: number;
  description: string;
  amount: number;
  currency: string;
  categoryId: number;
  categoryName: string;
  categoryIcon: string;
  location?: string;
  createdAt: string;
  timeAgo: string; // "2 hrs ago", "Yesterday"
}

/**
 * User information for header
 */
export interface IUserInfo {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  preferredCurrency: string;
}

/**
 * Notification for header badge
 */
export interface INotification {
  id: string;
  type: 'budget_alert' | 'expense_reminder' | 'trip_update';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
