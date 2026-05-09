# Firebase Setup Guide

This guide will help you set up Firebase Authentication and Firestore for the Task Management System.

## Prerequisites

- A Google account
- The project installed and dependencies installed (`npm install`)

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter your project name (e.g., "Task Manager")
4. Click "Continue"
5. Disable Google Analytics (optional, uncheck the box)
6. Click "Create project"
7. Wait for project creation to complete

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **Get started** (if this is first time)
3. In the **Sign-in method** tab, click **Email/Password**
4. Enable **Email/Password**
5. Enable **Email link sign-in** (optional)
6. Click **Save**

## Step 3: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database** (left sidebar)
2. Click **Create database**
3. Select **Start in test mode** (for development; use production mode for deployed apps)
4. Click **Next**
5. Select your region (closest to your location)
6. Click **Enable**

### Firestore Security Rules (Test Mode)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for authenticated users
    match /tasks/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 4: Get Firebase Credentials

1. In Firebase Console, click the gear icon ⚙️ (Project Settings)
2. Go to **Project settings**
3. Scroll down to "Your apps" section
4. Click the **Web** button (</> icon) to add a web app
5. Enter app nickname (e.g., "Task Manager Web")
6. Check "Also set up Firebase Hosting for this app" (optional)
7. Click **Register app**
8. Copy the Firebase config object

Your config should look like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "task-manager-xxxx.firebaseapp.com",
  projectId: "task-manager-xxxx",
  storageBucket: "task-manager-xxxx.appspot.com",
  messagingSenderId: "123456789...",
  appId: "1:123456789:web:abcdef...",
};
```

## Step 5: Add Credentials to Your Project

1. In your project root, create or edit `.env` file
2. Copy values from Firebase config:

```env
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=task-manager-xxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=task-manager-xxxx
VITE_FIREBASE_STORAGE_BUCKET=task-manager-xxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789...
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef...
```

3. Save the file
4. Restart your dev server: `npm run dev`

## Step 6: Verify Setup

1. Start the app: `npm run dev`
2. Navigate to http://localhost:5173
3. Try to register a new account
4. If successful, you should see:
   - A success message
   - Redirect to Dashboard
   - Firebase user created in Console

### Verify in Firebase Console

1. Go to **Authentication** → **Users**
2. You should see your registered user listed
3. Go to **Firestore Database** → **Data**
4. Create a test task in the app
5. You should see a `tasks` collection with your task

## Firestore Data Structure

### Tasks Collection

```
Collection: tasks
├── Document: auto-generated-id
│   ├── userId: string (user UID)
│   ├── title: string
│   ├── description: string
│   ├── status: string (Pending/Completed)
│   ├── createdDate: timestamp
│   └── updatedDate: timestamp
```

Example task document:

```json
{
  "userId": "abc123def456",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Pending",
  "createdDate": "2024-01-01T10:00:00Z",
  "updatedDate": "2024-01-01T10:00:00Z"
}
```

## Common Issues & Solutions

### Issue: "Firebase config is missing"

**Solution:** Make sure `.env` file has all Firebase credentials and dev server is restarted

### Issue: "User registration fails with 'auth/operation-not-allowed'"

**Solution:**

1. Go to Firebase Console → Authentication
2. Check if Email/Password provider is enabled
3. If not, enable it and try again

### Issue: "Tasks not showing in Firestore"

**Solution:**

1. Check Firestore security rules allow authenticated users to write
2. Verify user is logged in (check browser DevTools)
3. Check browser console for errors

### Issue: "Getting CORS error"

**Solution:**

1. Make sure you're using Firebase web SDK (already installed)
2. Check that API key is correct in `.env`

### Issue: "Firestore read/write limits exceeded"

**Solution:**

1. Check if security rules are correct
2. Make sure `userId` field is being set correctly
3. Review Firestore documentation on quota limits

## Firestore Security Rules (Production)

For production deployment, use these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Authenticate users and allow only their own data
    match /tasks/{taskId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }

    // Optional: User profiles
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

## Testing Authentication

### Test Registration

1. Click "Register"
2. Enter email and password
3. Confirm password
4. Submit
5. Should redirect to Dashboard

### Test Login

1. Logout
2. Click "Login"
3. Enter credentials
4. Should redirect to Dashboard

### Test Tasks with Different Users

1. Create a few tasks
2. Logout
3. Register another account
4. Verify only your tasks appear (not other user's tasks)
5. Create tasks with this account

## Upgrading to Production

Before deploying to production:

1. **Change Firestore Security Rules** (see section above)
2. **Update Firebase Config** (use environment-based config)
3. **Enable Authentication Methods** (add more providers if needed)
4. **Set Up Custom Domain** (Firebase Hosting optional)
5. **Review Security** (check all settings)
6. **Backup Data** (export Firestore data regularly)

## Firebase Pricing

- **Authentication:** Free up to 50,000 sign-ups/month
- **Firestore:** Free tier includes:
  - 1 GB storage
  - 50,000 reads/day
  - 20,000 writes/day
  - 20,000 deletes/day

See [Firebase Pricing](https://firebase.google.com/pricing) for details

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth)
- [React Firebase Integration](https://firebase.google.com/docs/database/web/start)

## Support

If you encounter issues:

1. Check browser console (F12) for errors
2. Check [Firebase Status](https://status.firebase.google.com/)
3. Review Firebase Console logs
4. Search Firebase documentation
5. Check Stack Overflow tagged with `firebase`

---

**Last Updated:** May 9, 2026  
**Firebase SDK Version:** Latest  
**Status:** Ready for development
