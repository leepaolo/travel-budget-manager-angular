// ====================================================================
// TRIP PLANNING INTERFACES
// ====================================================================

/**
 * Main interface for trip planning form data
 * Contains all the data needed for the trip planning components
 */
export interface ITripPlanner {
  basicInfo: ITripBasicInfo;
  budgetBreakdown: IBudgetBreakdownItem[];
  suggestedActivities: ISuggestedActivity[];
  formState: ITripFormState;
}

/**
 * Basic trip information section
 */
export interface ITripBasicInfo {
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  duration: number; // calculated days
  travelers: number;
  totalBudget: number;
  currency: string;
}

/**
 * Budget breakdown by category with progress bars
 */
export interface IBudgetBreakdownItem {
  categoryId: number;
  categoryName: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  percentage: number;
  isEditable: boolean;
  minAmount?: number;
  maxAmount?: number;
}

/**
 * Suggested activity from external API
 */
export interface ISuggestedActivity {
  id: string;
  name: string;
  description?: string;
  icon: string;
  price: number;
  currency: string;
  rating: number;
  maxRating: number;
  category: string;
  duration?: string;
  location?: string;
  imageUrl?: string;
  isSelected: boolean;
  isFree: boolean;
}

/**
 * Form state for trip planning
 */
export interface ITripFormState {
  isValid: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
  errors: ITripFormErrors;
  mode: 'create' | 'edit';
  tripId?: number;
}

/**
 * Form validation errors
 */
export interface ITripFormErrors {
  destination?: string;
  startDate?: string;
  endDate?: string;
  travelers?: string;
  totalBudget?: string;
  budgetBreakdown?: IBudgetBreakdownErrors;
}

export interface IBudgetBreakdownErrors {
  totalMismatch?: string;
  categoryErrors?: { [categoryId: number]: string };
}
