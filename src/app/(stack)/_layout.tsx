import { Stack } from "expo-router";

export default function RootLayout() {
  return <>
      <Stack>
        <Stack.Screen name="home" options={{title: 'Home Page'}} />
        <Stack.Screen name="boxes" options={{title: 'Your Boxes'}} />
        <Stack.Screen name="allitems" options={{title: 'Your Items'}} />
        <Stack.Screen name="newitem" options={{title: 'New Item'}} />
        <Stack.Screen name="newbox" options={{title: 'New Box'}} />
      </Stack>
    </>;
}
