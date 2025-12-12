# Centralized Data Management System

## Overview

The application now uses a **centralized data store** where all data is managed exclusively by the **Admin** role. Other user roles (Citizen, Merchant, Government) can only **read** data, while Admin has full **CRUD** (Create, Read, Update, Delete) capabilities.

## Architecture

### Data Store Location
- **File**: `backend/src/config/dataStore.ts`
- **Type**: In-memory data store (will be replaced with database in production)

### Data Structure

```typescript
// Centralized data store
export const dataStore = {
  transactions: Transaction[],           // All purchase transactions
  citizenData: Map<number, CitizenData>, // Citizen-specific metrics
  merchantData: Map<number, MerchantData>, // Merchant-specific metrics
  governmentData: GovernmentData         // National-level metrics
};
```

## Data Interfaces

### Transaction
```typescript
interface Transaction {
  id: string;
  userId: number;
  userName: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
  points: number;      // Auto-calculated: amount * 0.1
  vatAmount: number;   // Auto-calculated: amount * 0.15
}
```

### CitizenData
```typescript
interface CitizenData {
  userId: number;
  vatCashback: number;           // Auto-updated when transactions change
  behaviorImprovement: number;   // Percentage improvement
  nationalRanking: number;       // Ranking among all citizens
  totalSpending: number;         // Auto-updated from transactions
  monthlyPoints: number;         // Auto-updated from transactions
}
```

### MerchantData
```typescript
interface MerchantData {
  merchantId: number;
  totalRevenue: number;
  transactionCount: number;
  averageTransaction: number;
  customerCount: number;
  marketShare: number;
  ranking: number;
}
```

### GovernmentData
```typescript
interface GovernmentData {
  totalRevenue: number;
  totalTransactions: number;
  activeUsers: number;
  vatCollected: number;
  economicGrowth: number;
  localProductionRate: number;
}
```

## Data Flow

### 1. Admin Creates Transaction
```
Admin Dashboard → POST /api/admin/transactions → addTransaction()
  ↓
Creates new transaction with auto-calculated points and VAT
  ↓
Automatically updates citizen data (spending, points, VAT cashback)
  ↓
Transaction appears in citizen's dashboard immediately
```

### 2. Admin Deletes Transaction
```
Admin Dashboard → DELETE /api/admin/transactions/:id → deleteTransaction()
  ↓
Removes transaction from store
  ↓
Automatically updates citizen data (reverses the changes)
  ↓
Changes reflected in citizen's dashboard immediately
```

### 3. Admin Updates Citizen Data
```
Admin Dashboard → PUT /api/admin/citizen-data → updateCitizenData()
  ↓
Updates specific citizen metrics (VAT cashback, ranking, etc.)
  ↓
Changes visible in citizen's dashboard immediately
```

## API Endpoints

### Admin Endpoints (Write Access)

#### Create Transaction
```http
POST /api/admin/transactions
Authorization: Bearer <admin-token>

Body:
{
  "userId": 1,
  "userName": "Citizen User",
  "merchant": "SuperMart",
  "amount": 250.00,
  "category": "Groceries",
  "vatAmount": 37.50  // Optional, auto-calculated if not provided
}

Response:
{
  "message": "Transaction created successfully",
  "transaction": { ... }
}
```

#### Delete Transaction
```http
DELETE /api/admin/transactions/:id
Authorization: Bearer <admin-token>

Response:
{
  "message": "Transaction deleted successfully"
}
```

#### Update Citizen Data
```http
PUT /api/admin/citizen-data
Authorization: Bearer <admin-token>

Body:
{
  "userId": 1,
  "vatCashback": 600.25,
  "behaviorImprovement": 12,
  "nationalRanking": 184
}

Response:
{
  "message": "Citizen data updated successfully"
}
```

#### Get All Transactions
```http
GET /api/admin/transactions
Authorization: Bearer <admin-token>

Response:
{
  "transactions": [ ... ]
}
```

### User Endpoints (Read-Only Access)

#### Citizen Dashboard
```http
GET /api/citizen/dashboard
Authorization: Bearer <citizen-token>

Response:
{
  "vatCashback": 600.25,
  "behaviorImprovement": 12,
  "nationalRanking": 184,
  "totalSpending": 15420.50,
  "monthlyPoints": 1542
}
```

#### Citizen Transactions
```http
GET /api/citizen/transactions
Authorization: Bearer <citizen-token>

Response:
{
  "transactions": [ ... ],
  "summary": {
    "totalTransactions": 3,
    "totalAmount": 1900.00,
    "totalPoints": 190
  }
}
```

#### Merchant Dashboard
```http
GET /api/merchant/dashboard
Authorization: Bearer <merchant-token>

Response:
{
  "summary": {
    "totalRevenue": 125430.75,
    "transactionCount": 1247,
    "averageTransaction": 100.58,
    "customerCount": 892
  },
  "recentSales": [ ... ]
}
```

#### Government Dashboard
```http
GET /api/government/dashboard
Authorization: Bearer <government-token>

Response:
{
  "nationalMetrics": {
    "totalConsumerSpending": 1900.00,
    "totalTransactions": 3,
    "activeConsumers": 1,
    "activeMerchants": 1,
    "vatCollected": 285.00
  },
  "economicIndicators": { ... }
}
```

## Helper Functions

### Transaction Management
```typescript
// Add a new transaction (auto-updates citizen data)
addTransaction(transaction: Omit<Transaction, 'id'>): Transaction

// Delete a transaction (auto-updates citizen data)
deleteTransaction(id: string): boolean

// Get transactions for a specific user
getTransactionsByUserId(userId: number): Transaction[]
```

### Citizen Data Management
```typescript
// Get citizen data
getCitizenData(userId: number): CitizenData | undefined

// Update citizen data
updateCitizenData(userId: number, data: Partial<CitizenData>): void
```

### Merchant Data Management
```typescript
// Get merchant data
getMerchantData(merchantId: number): MerchantData | undefined

// Update merchant data
updateMerchantData(merchantId: number, data: Partial<MerchantData>): void

// Calculate merchant metrics from transactions
calculateMerchantMetrics(merchantId: number): MerchantData
```

### Government Data Management
```typescript
// Get government data
getGovernmentData(): GovernmentData

// Update government data
updateGovernmentData(data: Partial<GovernmentData>): void
```

## Automatic Calculations

### When Adding a Transaction
1. **Points**: `amount * 0.1` (10% of transaction amount)
2. **VAT Amount**: `amount * 0.15` (15% VAT rate) if not provided
3. **Citizen Updates**:
   - `totalSpending += amount`
   - `monthlyPoints += points`
   - `vatCashback += vatAmount * 0.16` (16% cashback on VAT)

### When Deleting a Transaction
1. **Citizen Updates** (reversed):
   - `totalSpending -= amount`
   - `monthlyPoints -= points`
   - `vatCashback -= vatAmount * 0.16`

## Admin Dashboard Features

### Transaction Management Tab
- **View all transactions** across all users
- **Add new transactions** with form validation
- **Delete transactions** with confirmation
- **Real-time updates** to user dashboards

### User Management Tab
- **View all users** with role filtering
- **Edit user details** (name, email, role)
- **Delete users** (except admin users)

### Citizen Data Tab
- **Update citizen metrics** directly
- **Set VAT cashback** amounts
- **Adjust behavior improvement** percentages
- **Update national rankings**

## Security & Authorization

### Role-Based Access Control
- **Admin**: Full CRUD access to all data
- **Citizen**: Read-only access to own data
- **Merchant**: Read-only access to own data
- **Government**: Read-only access to aggregated data

### Middleware Protection
All endpoints are protected by:
1. **Authentication Middleware**: Verifies JWT token
2. **Authorization Middleware**: Checks user role
3. **Input Validation**: Validates request data

## Testing the System

### 1. Login as Admin
```bash
Email: admin@example.com
Password: password123
```

### 2. Add a Transaction
- Navigate to Admin Dashboard → Transactions tab
- Click "Add Transaction"
- Fill in the form:
  - User ID: 1 (Citizen User)
  - User Name: Citizen User
  - Merchant: Test Store
  - Amount: 500.00
  - Category: Electronics
- Submit

### 3. Verify Citizen Dashboard
- Logout from admin
- Login as citizen (citizen@example.com / password123)
- Check dashboard for updated:
  - Total spending
  - Monthly points
  - VAT cashback
  - Transaction list

### 4. Delete Transaction
- Login as admin again
- Go to Transactions tab
- Click "Delete" on the test transaction
- Verify citizen dashboard updates automatically

## Migration to Database

When moving to production with PostgreSQL:

1. **Replace dataStore** with database queries
2. **Keep the same interfaces** for consistency
3. **Update helper functions** to use database operations
4. **Add database transactions** for data consistency
5. **Implement caching** for frequently accessed data

Example migration:
```typescript
// Before (in-memory)
export const addTransaction = (transaction) => {
  dataStore.transactions.push(transaction);
};

// After (database)
export const addTransaction = async (transaction) => {
  await db.query('INSERT INTO transactions ...', transaction);
};
```

## Best Practices

1. **Always use helper functions** instead of directly accessing dataStore
2. **Validate input data** before creating/updating records
3. **Handle errors gracefully** with appropriate error messages
4. **Log all admin actions** for audit trail
5. **Test data flow** after any changes to ensure consistency

## Future Enhancements

1. **Audit Log**: Track all admin actions with timestamps
2. **Bulk Operations**: Import/export transactions via CSV
3. **Data Validation**: More sophisticated validation rules
4. **Real-time Updates**: WebSocket for live dashboard updates
5. **Data Analytics**: Advanced reporting and visualization
6. **Backup/Restore**: Automated data backup system