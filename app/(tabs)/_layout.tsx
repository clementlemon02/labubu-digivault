import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textTertiary,
                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderTopWidth: 0,
                    height: 90,
                    paddingBottom: 30,
                    marginHorizontal: 20,
                    bottom: 20,
                    borderRadius: 35,
                    ...theme.shadows.magic,
                },
                tabBarBackground: () => (
                    <BlurView
                        tint="light"
                        intensity={60}
                        style={[StyleSheet.absoluteFill, { borderRadius: 35, overflow: 'hidden' }]}
                    />
                ),
                headerShown: false,
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '800',
                    marginTop: -5,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Vault',
                    tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
                        <View style={focused ? styles.activeIconBg : null}>
                            <Ionicons name={focused ? "cube" : "cube-outline"} size={24} color={color} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="scan"
                options={{
                    title: 'Portal',
                    tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
                        <View style={focused ? styles.activeIconBg : null}>
                            <Ionicons name={focused ? "aperture" : "aperture-outline"} size={24} color={color} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
                        <View style={focused ? styles.activeIconBg : null}>
                            <Ionicons name={focused ? "happy" : "happy-outline"} size={24} color={color} />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    activeIconBg: {
        backgroundColor: theme.colors.primary + '15',
        width: 45,
        height: 45,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    }
});
