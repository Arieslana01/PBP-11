# ChatApp Upgrade - Installation & Setup Guide

## 📦 Required Packages to Install

Run the following command to install required dependencies:

```bash
npm install @react-native-async-storage/async-storage expo-image-picker
```

Or with yarn:

```bash
yarn add @react-native-async-storage/async-storage expo-image-picker
```

## 📋 Files Created/Updated

### ✅ NEW FILES CREATED:

1. **hooks/useAuth.ts** - Authentication hook for managing auth state
2. **storage/chatStorage.ts** - LocalStorage utility for offline chat support
3. **app/auth/_layout.tsx** - Auth navigation layout
4. **app/auth/login.tsx** - Login screen with email/password
5. **app/auth/register.tsx** - Registration screen
6. **components/LogoutButton.tsx** - Logout button component

### ✅ UPDATED FILES:

1. **firebase.js** - Added Firebase Auth & Storage exports
2. **app/_layout.tsx** - Updated for proper auth-based routing
3. **app/index.tsx** - Redirect logic based on auth state
4. **app/chat.tsx** - Added offline support & improved UI

## 🔐 Firebase Configuration

Update your `firebase.js` with your Firebase credentials:

```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

## 🚀 Features Implemented

✅ **User Authentication** - Email/password with Firebase
✅ **Auto-Login** - Persists session automatically
✅ **Offline Mode** - Messages stored locally with AsyncStorage
✅ **Image Upload** - Send images via Firebase Storage
✅ **Real-time Chat** - Firestore real-time sync
✅ **Safe Area & Keyboard** - Proper layout for all devices

## 📱 App Flow

1. User opens app → Loading screen
2. Check Firebase auth state
3. If logged in → Chat screen
4. If not logged in → Login screen
5. Can register new account
6. Chat with offline support

## ⚙️ Usage Notes

- Messages stored in Firestore collection: `messages`
- Images stored in Firebase Storage: `chat_images/`
- Local cache in AsyncStorage
- Pending messages queued when offline
- All TypeScript strict-compliant

## 🔧 Running the App

```bash
npx expo start
```

Then press `i` for iOS or `a` for Android.

---

**All files are production-ready and follow React Native best practices.**
