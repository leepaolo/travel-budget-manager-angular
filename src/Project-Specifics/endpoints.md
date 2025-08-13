┌─────────────────────────────────────────────────────────────────────────┐
│ REST API ENDPOINTS │
└─────────────────────────────────────────────────────────────────────────┘

🔐 AUTH ENDPOINTS
├── POST /api/auth/login
├── POST /api/auth/register  
├── POST /api/auth/refresh
└── POST /api/auth/logout

👤 USER ENDPOINTS
├── GET /api/users/profile
├── PUT /api/users/profile
├── POST /api/users/avatar
└── GET /api/users/preferences

✈️ TRIP ENDPOINTS
├── GET /api/trips # List user trips
├── POST /api/trips # Create trip
├── GET /api/trips/:id # Get trip details
├── PUT /api/trips/:id # Update trip
├── DELETE /api/trips/:id # Delete trip
├── GET /api/trips/:id/budget # Get trip budget
└── PUT /api/trips/:id/budget # Update budget

💸 EXPENSE ENDPOINTS
├── GET /api/expenses # List expenses (filtered)
├── POST /api/expenses # Create expense
├── GET /api/expenses/:id # Get expense
├── PUT /api/expenses/:id # Update expense
├── DELETE /api/expenses/:id # Delete expense
├── POST /api/expenses/:id/receipt # Upload receipt
└── GET /api/expenses/categories # Get categories

💱 CURRENCY ENDPOINTS
├── GET /api/currency/rates # Current rates
├── GET /api/currency/rates/:date # Historical rates
└── POST /api/currency/convert # Convert amount

📊 ANALYTICS ENDPOINTS
├── GET /api/analytics/trip/:id # Trip analytics
├── GET /api/analytics/spending # Spending patterns
├── GET /api/analytics/budget-vs-actual
└── GET /api/analytics/export/:format

🔔 NOTIFICATION ENDPOINTS
├── POST /api/notifications/subscribe
├── GET /api/notifications/settings
└── PUT /api/notifications/settings
