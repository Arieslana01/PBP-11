#!/bin/bash

# This script helps verify your Firebase setup

echo "🔍 Checking Firebase Configuration..."
echo ""

# Check if firebase.js exists
if [ -f "firebase.js" ]; then
    echo "✅ firebase.js found"
    
    # Check if it has placeholder values
    if grep -q "YOUR_KEY" firebase.js; then
        echo "❌ Firebase credentials are NOT configured"
        echo "   Please follow FIREBASE_SETUP.md"
    else
        echo "✅ Firebase credentials appear to be configured"
    fi
else
    echo "❌ firebase.js not found"
fi

echo ""
echo "📱 To test the app:"
echo "1. Run: npx expo start"
echo "2. Press 'r' to reload"
echo "3. Scan QR code with Expo Go"
echo "4. Try to register a NEW account"
echo "5. Then login with that account"
echo ""
echo "If you see 'user not found' error on login BEFORE registering,"
echo "that means Firebase is working! 🎉"
