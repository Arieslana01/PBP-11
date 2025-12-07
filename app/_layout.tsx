import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { auth, onAuthStateChanged } from '../firebase';
import { useAuth } from '../hooks/useAuth';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  const { user, loading } = useAuth();
  const [authReady, setAuthReady] = useState(false);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, () => {
      setAuthReady(true);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!loading && authReady) {
      const inAuthGroup = segments[0] === 'auth';

      if (user && inAuthGroup) {
        router.replace('/chat');
      } else if (!user && !inAuthGroup && segments[0] !== 'index') {
        router.replace('/auth/login');
      }
    }
  }, [user, loading, authReady, segments]);

  if (loading || !authReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ animationEnabled: true }}>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="auth"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="chat"
        options={{
          headerShown: true,
          title: 'Chat',
        }}
      />
    </Stack>
  );
}
