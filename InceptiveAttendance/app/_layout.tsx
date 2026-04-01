import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { AppProvider } from '../src/context/AppContext';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../src/constants/Colors';

function NavigationGuard() {
  const { isAuthenticated, userRole, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inEmployeeGroup = segments[0] === '(employee)';
    const inManagerGroup = segments[0] === '(manager)';

    if (!isAuthenticated && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/(auth)/login');
    } else if (isAuthenticated) {
      if (inAuthGroup) {
        // Redirect to appropriate dashboard if authenticated and on login screen
        router.replace(userRole === 'employee' ? '/(employee)' : '/(manager)');
      } else if (userRole === 'employee' && inManagerGroup) {
        // Prevent employee from accessing manager screens
        router.replace('/(employee)');
      } else if (userRole === 'manager' && inEmployeeGroup) {
        // Prevent manager from accessing employee screens
        router.replace('/(manager)');
      }
    }
  }, [isAuthenticated, userRole, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <NavigationGuard />
      </AppProvider>
    </AuthProvider>
  );
}
