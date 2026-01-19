import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useCollection } from '../store/useCollection';

export default function RootLayout() {
    const loadCollection = useCollection((state) => state.loadCollection);

    useEffect(() => {
        loadCollection();
    }, [loadCollection]);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#0F0F0F' },
                    animation: 'slide_from_right',
                }}
            >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="toy/[id]"
                    options={{
                        headerShown: true,
                        headerTitle: 'Toy Details',
                        headerTransparent: true,
                        headerTintColor: '#FFFFFF',
                    }}
                />
                <Stack.Screen
                    name="customize/[id]"
                    options={{
                        headerShown: true,
                        headerTitle: 'Customize',
                        headerTintColor: '#FFFFFF',
                        headerStyle: { backgroundColor: '#1A1A1A' },
                    }}
                />
            </Stack>
        </GestureHandlerRootView>
    );
}
