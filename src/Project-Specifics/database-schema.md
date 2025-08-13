Database Schema
┌─────────────────────────────────────────────────────────────────────────┐
│ DATABASE SCHEMA │
└─────────────────────────────────────────────────────────────────────────┘

    ┌─────────────────┐         ┌─────────────────┐
    │      USERS      │◄────────┤      TRIPS      │
    │─────────────────│  1:N    │─────────────────│
    │ • id (PK)       │         │ • id (PK)       │
    │ • email         │         │ • user_id (FK)  │
    │ • password_hash │         │ • destination   │
    │ • first_name    │         │ • start_date    │
    │ • last_name     │         │ • end_date      │
    │ • avatar_url    │         │ • total_budget  │
    │ • currency_pref │         │ • status        │
    │ • created_at    │         │ • created_at    │
    └─────────────────┘         └─────────────────┘
             │                           │
             │                           │ 1:N
             │                           ▼
             │                  ┌─────────────────┐
             │                  │  TRIP_BUDGETS   │
             │                  │─────────────────│
             │                  │ • id (PK)       │
             │                  │ • trip_id (FK)  │
             │                  │ • category_id   │
             │                  │ • amount        │
             │                  │ • currency      │
             │                  └─────────────────┘
             │                           │
             │ 1:N                       │ N:1
             ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │    EXPENSES     │◄────────┤   CATEGORIES    │
    │─────────────────│  N:1    │─────────────────│
    │ • id (PK)       │         │ • id (PK)       │
    │ • user_id (FK)  │         │ • name          │
    │ • trip_id (FK)  │         │ • icon          │
    │ • category_id   │         │ • color         │
    │ • amount        │         │ • is_default    │
    │ • currency      │         └─────────────────┘
    │ • description   │
    │ • location      │
    │ • receipt_url   │
    │ • expense_date  │
    │ • created_at    │
    └─────────────────┘

         │ 1:N
         ▼

┌─────────────────┐
│ EXPENSE_TAGS │
│─────────────────│
│ • id (PK) │
│ • expense_id │
│ • tag_name │
└─────────────────┘
