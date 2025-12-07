## 🔴 CRITICAL: Firebase Configuration Required

Your app is showing login errors because **Firebase is not configured**!

### ✅ Steps to Fix:

1. **Go to Firebase Console**: https://console.firebase.google.com/

2. **Create a new Firebase Project** (if you don't have one):
   - Click "Create Project"
   - Enter project name
   - Enable Google Analytics (optional)
   - Click "Create"

3. **Get Your Credentials**:
   - Click the Web icon (</>) to add a web app
   - Copy the entire `firebaseConfig` object

4. **Update `firebase.js`**:
   - Open: `/Users/apple/Documents/semester 5/ChatApp/firebase.js`
   - Replace the `firebaseConfig` with your credentials

Example (replace with YOUR actual values):
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxxx...",
  authDomain: "yourproject.firebaseapp.com",
  projectId: "yourproject-12345",
  storageBucket: "yourproject-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};
```

5. **Enable Authentication** in Firebase:
   - Go to "Authentication" in left sidebar
   - Click "Get Started"
   - Click "Email/Password"
   - Enable "Email/Password"
   - Click "Save"

6. **Enable Firestore Database**:
   - Go to "Firestore Database" in left sidebar
   - Click "Create Database"
   - Start in "Test mode"
   - Choose location closest to you
   - Click "Create"

7. **Enable Cloud Storage** (for images):
   - Go to "Storage" in left sidebar
   - Click "Get Started"
   - Accept default settings
   - Click "Done"

8. **Restart your app**:
   ```bash
   npx expo start
   ```
   - Press `r` to reload
   - Scan QR code again

### 🧪 Test It:
- Try to register a new account
- If you see "user not found" on login, it means Firebase is working!
- After registering, you should be able to login and see the chat

---

**Without these steps, the app cannot function!**
