import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';
import { useCollection } from '../../store/useCollection';

export default function ProfileScreen() {
    const { collection } = useCollection();

    const stats = [
        { label: 'Total Scanned', value: collection.length, icon: 'scan-outline', color: theme.colors.primary },
        { label: 'Unique Series', value: Array.from(new Set(collection.map(i => i.toy.series))).length, icon: 'list-outline', color: theme.colors.secondary },
        { label: 'Custom Versions', value: collection.filter(i => i.customization).length, icon: 'color-palette-outline', color: theme.colors.accent },
        { label: 'Rank', value: 'Collector', icon: 'ribbon-outline', color: '#4CAF50' },
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.profileHeader}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200' }}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.editButton}>
                        <Ionicons name="pencil" size={16} color="#FFF" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.username}>CollectonKing88</Text>
                <Text style={styles.bio}>PopMart enthusiast & Labubu collector</Text>
            </View>

            <View style={styles.statsGrid}>
                {stats.map((stat, index) => (
                    <View key={index} style={styles.statCard}>
                        <View style={[styles.iconBox, { backgroundColor: stat.color + '20' }]}>
                            <Ionicons name={stat.icon as any} size={24} color={stat.color} />
                        </View>
                        <Text style={styles.statValue}>{stat.value}</Text>
                        <Text style={styles.statLabel}>{stat.label}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="settings-outline" size={24} color="#FFF" />
                    <Text style={styles.menuText}>App Settings</Text>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.textTertiary} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="shield-checkmark-outline" size={24} color="#FFF" />
                    <Text style={styles.menuText}>Privacy & Security</Text>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.textTertiary} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="help-circle-outline" size={24} color="#FFF" />
                    <Text style={styles.menuText}>Help & Support</Text>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.textTertiary} />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutButton}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <Text style={styles.versionText}>DigiVault Beta v1.0.0</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F0F0F',
    },
    content: {
        paddingBottom: 40,
    },
    profileHeader: {
        alignItems: 'center',
        padding: 32,
        backgroundColor: '#1A1A1A',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: theme.colors.primary,
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: theme.colors.secondary,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#1A1A1A',
    },
    username: {
        color: '#FFF',
        ...theme.typography.title,
        marginBottom: 4,
    },
    bio: {
        color: theme.colors.textSecondary,
        ...theme.typography.caption,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 16,
        gap: 12,
    },
    statCard: {
        width: (width - 44) / 2,
        backgroundColor: '#1A1A1A',
        padding: 20,
        borderRadius: 24,
        alignItems: 'center',
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    statValue: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
    statLabel: {
        color: theme.colors.textSecondary,
        ...theme.typography.small,
    },
    menuContainer: {
        padding: 16,
        marginTop: 8,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        padding: 16,
        borderRadius: 20,
        marginBottom: 12,
    },
    menuText: {
        flex: 1,
        color: '#FFF',
        marginLeft: 16,
        fontWeight: '600',
    },
    logoutButton: {
        marginTop: 20,
        alignSelf: 'center',
    },
    logoutText: {
        color: '#FF4444',
        fontWeight: 'bold',
    },
    versionText: {
        color: theme.colors.textTertiary,
        fontSize: 12,
        textAlign: 'center',
        marginTop: 24,
    },
});
