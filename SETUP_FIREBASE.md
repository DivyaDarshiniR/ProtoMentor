# 🔥 Firebase Setup Guide for ProtoMentor

Follow these steps to enable Firebase features (authentication + saving roadmaps).

---

## Step 1: Create Firebase Project

1. Go to: https://console.firebase.google.com/
2. Click **"Add project"**
3. Enter project name (e.g., "protomentor")
4. **Disable** Google Analytics (optional, not needed)
5. Click **"Create project"**
6. Wait for project to be created

---

## Step 2: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"**
3. Go to **Sign-in method** tab
4. Click **Google**
5. Toggle **Enable**
6. Select support email
7. Click **Save**

---

## Step 3: Create Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Select **"Start in test mode"** (OK for hackathon)
4. Choose a location (pick closest to you)
5. Click **"Enable"**

---

## Step 4: Get Web App Config

1. In Firebase Console, click the **gear icon** (⚙️) → **Project settings**
2. Scroll down to **"Your apps"**
3. Click the **`</>` Web** icon
4. Register app with nickname (e.g., "ProtoMentor Web")
5. **Copy the `firebaseConfig` object**

It looks like:
```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## Step 5: Update Frontend Config

1. Open `client/src/config/firebase.ts` in your editor
2. Replace the placeholder values with your actual config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

3. Save the file

---

## Step 6: (Optional) Backend Firebase Admin

If you want to save projects from the backend:

1. In Firebase Console → Project Settings → Service Accounts
2. Click **"Generate new private key"**
3. Save the JSON file
4. In `server/.env`, add:

```env
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"...","private_key":"..."}
```

(Or paste the entire JSON as a single line)

---

## Step 7: Test

1. Start your servers: `npm run dev`
2. Open `http://localhost:3000`
3. Try signing in with Google (if you added auth UI)
4. Generate a project
5. Check Firebase Console → Firestore → `projects` collection
6. You should see your project saved! 🎉

---

## ✅ Done!

Your Firebase integration is complete. Users can now:
- Sign in with Google
- Save their projects automatically
- Access them later

---

**Note**: Firebase free tier (Spark plan) is sufficient for hackathons. No credit card required!




