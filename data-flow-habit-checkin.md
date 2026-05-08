# Data Flow: Habit Check-In

## Step 1: User Clicks "Check In" in React Frontend
- **Data Transmitted**: Habit ID, current date.
- **Trust Boundary Crossed**: React frontend ↔ Express backend.
- **Validation**: None (frontend does not validate input).
- **Transformation**: None.

## Step 2: POST /api/habits/:habit_id/checkins
- **Data Transmitted**: Habit ID, user ID (from JWT), current date.
- **Trust Boundary Crossed**: Express backend ↔ Service layer.
- **Validation**:
  - JWT token is verified.
  - Habit ID is validated (e.g., format, existence).
  - Check-in date is validated (e.g., no duplicates).
- **Transformation**: None.

## Step 3: Service Layer → Repository Layer
- **Data Transmitted**: Habit ID, user ID, check-in date.
- **Trust Boundary Crossed**: Service layer ↔ Repository layer.
- **Validation**: None (assumes service layer has validated input).
- **Transformation**: Data is mapped to database schema.

## Step 4: Repository Layer → Database
- **Data Transmitted**: SQL query (insert check-in).
- **Trust Boundary Crossed**: Repository layer ↔ Database.
- **Validation**: Database enforces schema constraints (e.g., unique check-ins).
- **Transformation**: None.

## Step 5: Database → Repository Layer
- **Data Transmitted**: Check-in record.
- **Trust Boundary Crossed**: Database ↔ Repository layer.
- **Validation**: None.
- **Transformation**: Database record is mapped to JavaScript object.

## Step 6: Repository Layer → Service Layer
- **Data Transmitted**: Check-in record.
- **Trust Boundary Crossed**: Repository layer ↔ Service layer.
- **Validation**: None.
- **Transformation**: None.

## Step 7: Service Layer → Frontend
- **Data Transmitted**: Check-in confirmation.
- **Trust Boundary Crossed**: Express backend ↔ React frontend.
- **Validation**: None.
- **Transformation**: None.