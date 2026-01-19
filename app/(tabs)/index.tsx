import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCollection } from '../../store/useCollection';
import { ToyCard } from '../../components/ToyCard';
import { theme } from '../../constants/theme';
import { SERIES_LIST } from '../../constants/toys';
import { MagicalBackground } from '../../components/MagicalBackground';

export default function VaultScreen() {
    const router = useRouter();
    const { collection, isLoading, resetToScrapedData } = useCollection();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSeries, setSelectedSeries] = useState('All');

    const filteredCollection = collection.filter((item) => {
        const matchesSearch = item.toy.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSeries = selectedSeries === 'All' || item.toy.series === selectedSeries;
        return matchesSearch && matchesSeries;
    });

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.topRow}>
                <Text style={styles.title}>Fairy Vault</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                        style={[styles.profileIcon, { marginRight: 15 }]}
                        onPress={() => resetToScrapedData()}
                    >
                        <Ionicons name="refresh-circle" size={40} color={theme.colors.sparkle} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.profileIcon} onPress={() => router.push('/profile')}>
                        <Ionicons name="person-circle" size={40} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={theme.colors.textSecondary} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Find a friend..."
                    placeholderTextColor={theme.colors.textTertiary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.seriesFilter}>
                <TouchableOpacity
                    style={[
                        styles.filterChip,
                        selectedSeries === 'All' && styles.filterChipActive,
                    ]}
                    onPress={() => setSelectedSeries('All')}
                >
                    <Text style={[
                        styles.filterText,
                        selectedSeries === 'All' && styles.filterTextActive,
                    ]}>All</Text>
                </TouchableOpacity>
                {SERIES_LIST.map((series: string) => (
                    <TouchableOpacity
                        key={series}
                        style={[
                            styles.filterChip,
                            selectedSeries === series && styles.filterChipActive,
                        ]}
                        onPress={() => setSelectedSeries(series)}
                    >
                        <Text style={[
                            styles.filterText,
                            selectedSeries === series && styles.filterTextActive,
                        ]}>{series}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>{collection.length}</Text>
                    <Text style={styles.statLabel}>Friends</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>
                        {Math.max(1, Math.floor(collection.reduce((acc, curr) => acc + curr.level, 0) / (collection.length || 1)))}
                    </Text>
                    <Text style={styles.statLabel}>Avg Lv.</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                    <Text style={styles.statValue}>
                        {collection.filter((i: any) => i.toy.rarity === 'Secret' || i.toy.rarity === 'Hidden').length}
                    </Text>
                    <Text style={styles.statLabel}>Mystique</Text>
                </View>
            </View>
        </View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
                <Ionicons name="cloud" size={80} color={theme.colors.primaryLight} />
                <Ionicons name="sparkles" size={40} color={theme.colors.secondary} style={styles.floatingSparkle} />
            </View>
            <Text style={styles.emptyTitle}>The forest is quiet...</Text>
            <Text style={styles.emptySubtitle}>Visit the portal to summon your first magical companion!</Text>
            <TouchableOpacity
                style={styles.scanButton}
                onPress={() => router.push('/scan')}
            >
                <Text style={styles.scanButtonText}>Enter the Portal</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <MagicalBackground />
            <FlatList
                data={filteredCollection}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ToyCard
                        item={item}
                        onPress={() => router.push(`/toy/${item.id}`)}
                    />
                )}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={!isLoading ? renderEmptyState : null}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.dark,
    },
    header: {
        padding: theme.spacing.m,
        paddingTop: theme.spacing.xl + 20,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    title: {
        ...theme.typography.heading,
        color: theme.colors.text,
        fontSize: 32,
    },
    profileIcon: {
        ...theme.shadows.magic,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: theme.borderRadius.m,
        paddingHorizontal: theme.spacing.m,
        marginBottom: theme.spacing.m,
        ...theme.shadows.magic,
        height: 54,
    },
    searchIcon: {
        marginRight: theme.spacing.s,
    },
    searchInput: {
        flex: 1,
        color: theme.colors.text,
        ...theme.typography.body,
        fontWeight: '600',
    },
    seriesFilter: {
        marginBottom: theme.spacing.m,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: theme.borderRadius.full,
        backgroundColor: '#FFFFFF',
        marginRight: theme.spacing.s,
        ...theme.shadows.glow,
    },
    filterChipActive: {
        backgroundColor: theme.colors.primary,
    },
    filterText: {
        color: theme.colors.textSecondary,
        fontSize: 13,
        fontWeight: '700',
    },
    filterTextActive: {
        color: '#FFFFFF',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: theme.colors.secondaryLight,
        borderRadius: theme.borderRadius.l,
        padding: theme.spacing.m + 4,
        alignItems: 'center',
        justifyContent: 'space-around',
        marginBottom: theme.spacing.s,
        ...theme.shadows.glow,
    },
    statBox: {
        alignItems: 'center',
    },
    statValue: {
        color: theme.colors.text,
        fontSize: 24,
        fontWeight: '900',
    },
    statLabel: {
        color: theme.colors.textSecondary,
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginTop: 2,
    },
    statDivider: {
        width: 1.5,
        height: '50%',
        backgroundColor: 'rgba(0,0,0,0.05)',
    },
    listContent: {
        paddingBottom: 100,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.m,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
        marginTop: 40,
    },
    emptyIconContainer: {
        width: 140,
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.m,
    },
    floatingSparkle: {
        position: 'absolute',
        top: 20,
        right: 20,
    },
    emptyTitle: {
        ...theme.typography.title,
        color: theme.colors.text,
        fontSize: 24,
    },
    emptySubtitle: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: theme.spacing.s,
        marginBottom: theme.spacing.xl,
        paddingHorizontal: 20,
    },
    scanButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 40,
        paddingVertical: 18,
        borderRadius: theme.borderRadius.full,
        ...theme.shadows.magic,
    },
    scanButtonText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 18,
        letterSpacing: 0.5,
    },
});
