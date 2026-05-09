# Task Management System - Database Schema & Storage Design

## Overview

This document describes the data structure and storage design for the Task Management System frontend. All data is stored using browser's localStorage API for client-side persistence.

## Storage Architecture

### Storage Keys Convention

```
taskApp_users          # All registered users
taskApp_user           # Currently logged-in user
taskApp_token          # JWT authentication token
taskApp_tasks_${userId} # Tasks for specific user
```

---

## 1. Users Collection

### Storage Key

```
localStorage['taskApp_users']
```

### Data Structure

```javascript
{
  "id": "1704110400000",           // Timestamp-based unique ID
  "email": "user@example.com",     // User email (unique)
  "passwordHash": "hashedvalue",   // Hashed password
  "createdAt": "2024-01-01T10:00:00Z" // Registration timestamp
}
```

### Schema Details

| Field        | Type           | Description                        | Required |
| ------------ | -------------- | ---------------------------------- | -------- |
| id           | String         | Unique identifier (timestamp)      | Yes      |
| email        | String         | User email (unique constraint)     | Yes      |
| passwordHash | String         | Hashed password (simple hash demo) | Yes      |
| createdAt    | ISO8601 String | Account creation timestamp         | Yes      |

### Example Data

```json
[
  {
    "id": "1704110400000",
    "email": "alice@example.com",
    "passwordHash": "1234567890abcdef",
    "createdAt": "2024-01-01T10:00:00.000Z"
  },
  {
    "id": "1704110500000",
    "email": "bob@example.com",
    "passwordHash": "fedcba0987654321",
    "createdAt": "2024-01-01T10:05:00.000Z"
  }
]
```

### Validation Rules

- Email must be unique (checked before registration)
- Email must match regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Password must be at least 6 characters
- ID is auto-generated as timestamp

---

## 2. Current User Session

### Storage Key

```
localStorage['taskApp_user']
```

### Data Structure

```javascript
{
  "id": "1704110400000",        // User ID (references Users collection)
  "email": "user@example.com"   // User email
}
```

### Schema Details

| Field | Type   | Description |
| ----- | ------ | ----------- |
| id    | String | User ID     |
| email | String | User email  |

### Example

```json
{
  "id": "1704110400000",
  "email": "alice@example.com"
}
```

**Note:** This is null/undefined when user is logged out

---

## 3. Authentication Token

### Storage Key

```
localStorage['taskApp_token']
```

### Data Structure

```
header.payload.signature
```

### JWT Format (Base64 Encoded)

```javascript
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "userId": "1704110400000",
  "iat": 1704110400000
}

Signature: "mock-secret"
```

### Example Token

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxNzA0MTEwNDAwMDAwIiwiaWF0IjoxNzA0MTEwNDAwMDAwfQ.bW9jay1zZWNyZXQ=
```

**Note:** This is null/undefined when user is logged out

---

## 4. Tasks Collection (Per User)

### Storage Key

```
localStorage['taskApp_tasks_${userId}']
```

Example: `localStorage['taskApp_tasks_1704110400000']`

### Data Structure

```javascript
{
  "id": "1704110400001",                    // Unique task ID (timestamp)
  "title": "Complete project",              // Task title
  "description": "Finish the system",       // Task description
  "status": "Pending",                      // Task status
  "createdDate": "2024-01-01T10:00:00.000Z", // Creation timestamp
  "updatedDate": "2024-01-01T10:05:00.000Z"  // Last update timestamp
}
```

### Schema Details

| Field       | Type           | Description                | Required | Constraints              |
| ----------- | -------------- | -------------------------- | -------- | ------------------------ |
| id          | String         | Unique task ID (timestamp) | Yes      | Auto-generated           |
| title       | String         | Task title                 | Yes      | Min 1 character, trimmed |
| description | String         | Task description           | No       | Trimmed                  |
| status      | Enum           | Task status                | Yes      | "Pending" OR "Completed" |
| createdDate | ISO8601 String | Creation timestamp         | Yes      | Auto-generated           |
| updatedDate | ISO8601 String | Last update timestamp      | Yes      | Auto-generated           |

### Status Values

```
Pending   - Task not completed
Completed - Task completed
```

### Example Data

```json
[
  {
    "id": "1704110400001",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "Pending",
    "createdDate": "2024-01-01T10:00:00.000Z",
    "updatedDate": "2024-01-01T10:00:00.000Z"
  },
  {
    "id": "1704110400002",
    "title": "Complete React project",
    "description": "Task management system with CRUD",
    "status": "Completed",
    "createdDate": "2024-01-01T08:30:00.000Z",
    "updatedDate": "2024-01-01T15:45:00.000Z"
  },
  {
    "id": "1704110400003",
    "title": "Team meeting",
    "description": "",
    "status": "Pending",
    "createdDate": "2024-01-01T14:00:00.000Z",
    "updatedDate": "2024-01-01T14:00:00.000Z"
  }
]
```

### Validation Rules

- Title is required (non-empty after trim)
- Title max length: 500 characters
- Description max length: 5000 characters
- Status must be one of predefined values
- Timestamps are ISO8601 format

---

## Complete Example: localStorage Snapshot

```javascript
// User registration and task creation flow

// After user "alice@example.com" registers:
localStorage["taskApp_users"] = JSON.stringify([
  {
    id: "1704110400000",
    email: "alice@example.com",
    passwordHash: "somehash123",
    createdAt: "2024-01-01T10:00:00.000Z",
  },
]);

localStorage["taskApp_user"] = JSON.stringify({
  id: "1704110400000",
  email: "alice@example.com",
});

localStorage["taskApp_token"] = "header.payload.signature";

// After creating 2 tasks:
localStorage["taskApp_tasks_1704110400000"] = JSON.stringify([
  {
    id: "1704110400001",
    title: "Learn React",
    description: "Complete React tutorial",
    status: "Pending",
    createdDate: "2024-01-01T10:05:00.000Z",
    updatedDate: "2024-01-01T10:05:00.000Z",
  },
  {
    id: "1704110400002",
    title: "Build project",
    description: "Create task management app",
    status: "Completed",
    createdDate: "2024-01-01T10:10:00.000Z",
    updatedDate: "2024-01-01T15:30:00.000Z",
  },
]);
```

---

## Data Operations

### CREATE (Insert)

```javascript
// Register user
users.push(newUser);
localStorage["taskApp_users"] = JSON.stringify(users);

// Create task
tasks.push(newTask);
localStorage[`taskApp_tasks_${userId}`] = JSON.stringify(tasks);
```

### READ (Query)

```javascript
// Get current user
const user = JSON.parse(localStorage["taskApp_user"]);

// Get user's tasks
const tasks = JSON.parse(localStorage[`taskApp_tasks_${userId}`] || "[]");

// Find task by ID
const task = tasks.find((t) => t.id === taskId);
```

### UPDATE (Modify)

```javascript
// Update task
const tasks = JSON.parse(localStorage[`taskApp_tasks_${userId}`]);
const updated = tasks.map((t) =>
  t.id === taskId
    ? { ...t, title: newTitle, updatedDate: new Date().toISOString() }
    : t,
);
localStorage[`taskApp_tasks_${userId}`] = JSON.stringify(updated);
```

### DELETE (Remove)

```javascript
// Delete task
const tasks = JSON.parse(localStorage[`taskApp_tasks_${userId}`]);
const filtered = tasks.filter((t) => t.id !== taskId);
localStorage[`taskApp_tasks_${userId}`] = JSON.stringify(filtered);

// Logout user
localStorage.removeItem("taskApp_user");
localStorage.removeItem("taskApp_token");
```

---

## Data Integrity & Constraints

### Uniqueness Constraints

- **Email:** Must be unique across all users (checked on registration)
- **Task ID:** Unique within user's task collection
- **User ID:** Unique across all users

### Referential Integrity

- Task's `userId` (implicit in storage key) must reference existing user
- Current user must exist in users collection
- Tasks are isolated per user (no cross-user data visibility)

### Data Validation

- All timestamps must be valid ISO8601 format
- Email must pass basic validation regex
- Status must be one of predefined enum values
- No null/undefined required fields

---

## Storage Limits

### Browser localStorage Limits

- Typically 5-10MB per domain
- Varies by browser (check browser documentation)
- Affects max number of tasks/users possible

### Practical Limits (Set in Code)

```javascript
VITE_MAX_TASKS_PER_USER = 1000; // Max 1000 tasks per user
```

---

## Migration Path to Real Database

### If switching from localStorage to Backend:

#### Step 1: Backend Database Schema (MongoDB Example)

```javascript
// Users Collection
db.users.insertOne({
  _id: ObjectId(),
  email: "user@example.com",
  passwordHash: "bcrypt_hash",
  createdAt: ISODate("2024-01-01T10:00:00Z"),
});

// Tasks Collection
db.tasks.insertOne({
  _id: ObjectId(),
  userId: ObjectId("user_id"),
  title: "Task title",
  description: "Task description",
  status: "Pending",
  createdDate: ISODate("2024-01-01T10:00:00Z"),
  updatedDate: ISODate("2024-01-01T10:00:00Z"),
});
```

#### Step 2: Update Frontend API Calls

```javascript
// Instead of localStorage operations
// Use fetch/axios to call backend API

const createTask = async (title, description, status) => {
  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, description, status }),
  });
  return response.json();
};
```

---

## Security Considerations

### Current Implementation (Demo)

- ❌ No password encryption
- ❌ Client-side only
- ❌ No HTTPS
- ❌ localStorage accessible to JavaScript

### Production Recommendations

- ✅ Use bcryptjs for password hashing
- ✅ Implement server-side validation
- ✅ Use HTTPS
- ✅ Store sensitive tokens in httpOnly cookies
- ✅ Implement CORS
- ✅ Add rate limiting
- ✅ Input sanitization

---

## Backup & Recovery

### Exporting Data (User Export)

```javascript
const exportUserData = (userId) => {
  const users = JSON.parse(localStorage["taskApp_users"]);
  const tasks = JSON.parse(localStorage[`taskApp_tasks_${userId}`] || "[]");
  return {
    users: users.filter((u) => u.id === userId),
    tasks,
  };
};
```

### Importing Data

```javascript
const importUserData = (backupData) => {
  localStorage["taskApp_users"] = JSON.stringify(backupData.users);
  localStorage[`taskApp_tasks_${userId}`] = JSON.stringify(backupData.tasks);
};
```

---

## Version History

| Date       | Version | Changes               |
| ---------- | ------- | --------------------- |
| 2024-01-01 | 1.0     | Initial schema design |

---

**Documentation Version:** 1.0  
**Last Updated:** May 9, 2026  
**Storage Type:** Browser localStorage (Client-side)  
**Production Ready:** No (Frontend only, use real database for production)
