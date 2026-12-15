import { AuthProvider } from "@/util/context";
import { Stack } from "expo-router";
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded, error] = useFonts({
    'Poppins-Regular': require('@/assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('@/assets/fonts/Poppins-Regular.ttf')
  })

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <AuthProvider>
      <Stack>
        <Stack.Screen name="index" options={{title: 'Devin\'s Storage Tracker'}} />
        <Stack.Screen name="scanQR" options={{title: 'Scan a QR Code'}} />
        <Stack.Screen name="signup" options={{title: 'Sign Up'}} />
        <Stack.Screen name="login" options={{title: 'Log In'}} />
        <Stack.Screen name="boxlist" options={{title: 'What\'s in the box?'}} />
        <Stack.Screen name="(stack)" options={{headerShown: false}} />
      </Stack>
    </AuthProvider>;
}
