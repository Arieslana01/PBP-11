import { router } from 'expo-router';
import { Button } from 'react-native';
import { auth, signOut } from '../firebase';
import { useAuth } from '../hooks/useAuth';

export default function LogoutButton() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/(auth)/login' as any);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (!user) return null;

  return (
    <Button
      title="Logout"
      onPress={handleLogout}
      color="#ff3b30"
    />
  );
}
