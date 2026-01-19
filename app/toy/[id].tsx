import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
    interpolate,
    Extrapolate,
    withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useCollection } from '../../store/useCollection';
import { theme } from '../../constants/theme';
import { MagicalBackground } from '../../components/MagicalBackground';
import { LinearGradient } from 'expo-linear-gradient';

export default function ToyDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { width, height } = useWindowDimensions();
    const getItemById = useCollection((state) => state.getItemById);
    const removeToy = useCollection((state) => state.removeToy);
    const playWithToy = useCollection((state) => state.playWithToy);

    const item = getItemById(id as string);
    const floatAnim = useSharedValue(0);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const contextX = useSharedValue(0);
    const contextY = useSharedValue(0);
    const scale = useSharedValue(1);

    // 3D Tilt Values
    const rotateX = useSharedValue(0);
    const rotateY = useSharedValue(0);

    useEffect(() => {
        // Continuous gentle 3D breathing
        floatAnim.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 3000 }),
                withTiming(0, { duration: 3000 })
            ),
            -1,
            true
        );
    }, []);

    const panGesture = Gesture.Pan()
        .onStart(() => {
            contextX.value = translateX.value;
            contextY.value = translateY.value;
            scale.value = withSpring(1.2);
        })
        .onUpdate((event) => {
            translateX.value = contextX.value + event.translationX;
            translateY.value = contextY.value + event.translationY;

            // Add 3D tilt based on drag position
            rotateY.value = interpolate(event.translationX, [-100, 100], [20, -20]);
            rotateX.value = interpolate(event.translationY, [-100, 100], [-20, 20]);
        })
        .onEnd(() => {
            translateX.value = withSpring(0);
            translateY.value = withSpring(0);
            scale.value = withSpring(1);
            rotateX.value = withSpring(0);
            rotateY.value = withSpring(0);
        });

    const tapGesture = Gesture.Tap()
        .numberOfTaps(2)
        .onEnd(() => {
            scale.value = withSequence(
                withTiming(1.6, { duration: 200 }),
                withTiming(1, { duration: 250 })
            );
            // 3D Flip on hug
            rotateY.value = withSequence(
                withTiming(180, { duration: 400 }),
                withTiming(360, { duration: 400 })
            );
        });

    const composedGesture = Gesture.Simultaneous(panGesture, tapGesture);

    const animatedImageStyle = useAnimatedStyle(() => {
        const floatY = interpolate(floatAnim.value, [0, 1], [0, -15], Extrapolate.CLAMP);
        const autoRotate = interpolate(floatAnim.value, [0, 1], [-2, 2], Extrapolate.CLAMP);

        return {
            transform: [
                { perspective: 1000 },
                { translateX: translateX.value },
                { translateY: translateY.value + floatY },
                { rotateX: `${rotateX.value}deg` },
                { rotateY: `${rotateY.value}deg` },
                { rotateZ: `${autoRotate}deg` },
                { scale: scale.value }
            ],
            zIndex: 10,
        };
    });

    const shadowStyle = useAnimatedStyle(() => {
        const shadowOpacity = interpolate(floatAnim.value, [0, 1], [0.3, 0.1], Extrapolate.CLAMP);
        const shadowScale = interpolate(floatAnim.value, [0, 1], [1, 0.8], Extrapolate.CLAMP);

        return {
            opacity: shadowOpacity,
            transform: [
                { translateX: translateX.value * 1.2 }, // Shadow moves faster for perspective
                { scale: shadowScale * scale.value },
            ],
        };
    });

    const pedestalStyle = useAnimatedStyle(() => {
        const pTiltX = interpolate(rotateX.value, [-20, 20], [5, -5]);
        const pTiltY = interpolate(rotateY.value, [-20, 20], [-5, 5]);

        return {
            transform: [
                { perspective: 1000 },
                { rotateX: `${pTiltX}deg` },
                { rotateY: `${pTiltY}deg` },
            ],
        };
    });

    if (!item) {
        return (
            <View style={styles.errorContainer}>
                <MagicalBackground />
                <Text style={styles.errorText}>Toy has floated away!</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backLink}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const { toy } = item;
    const rarityColor = theme.colors.rarity[toy.rarity.toLowerCase().replace(' ', '') as keyof typeof theme.colors.rarity] || theme.colors.primary;

    const handlePlay = () => {
        playWithToy(item.id);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        // Visual feedback for play - bouncy 3D jump
        scale.value = withSequence(withSpring(1.4), withSpring(1));
    };

    const handleDelete = () => {
        removeToy(id as string);
        router.push('/');
    };

    const expProgress = (item.experience / (item.level * 100)) * 100;

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.container}>
                <Stack.Screen options={{
                    headerTitle: toy.name,
                    headerTransparent: true,
                    headerTintColor: theme.colors.text,
                    headerTitleStyle: { fontWeight: '900', color: theme.colors.primary }
                }} />
                <MagicalBackground />

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Main Display Area */}
                    <View style={[styles.displayArea, { height: height * 0.5 }]}>

                        {/* Pedestal System */}
                        <Animated.View style={[styles.pedestalContainer, pedestalStyle]}>
                            <View style={styles.pedestalBase}>
                                <LinearGradient
                                    colors={['#E0E0E0', '#FFFFFF', '#D0D0D0']}
                                    style={StyleSheet.absoluteFill}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                />
                                <View style={styles.pedestalEdge} />
                            </View>

                            {/* Grounded Shadow */}
                            <Animated.View style={[styles.groundShadow, shadowStyle]} />

                            {/* Reflection Floor */}
                            <LinearGradient
                                colors={['rgba(255,255,255,0.4)', 'transparent']}
                                style={styles.reflectionFloor}
                            />
                        </Animated.View>

                        {/* Interactive Character */}
                        <GestureDetector gesture={composedGesture}>
                            <Animated.View style={animatedImageStyle}>
                                <Animated.Image
                                    source={{ uri: toy.imageUrl }}
                                    style={[styles.mainImage, { width: width * 0.75, height: width * 0.75 }]}
                                    resizeMode="contain"
                                />
                            </Animated.View>
                        </GestureDetector>

                        <View style={styles.rarityBadgeContainer}>
                            <View style={[styles.rarityBadge, { backgroundColor: rarityColor }]}>
                                <Text style={styles.rarityText}>{toy.rarity}</Text>
                            </View>
                        </View>

                        <Text style={styles.playHint}>Model Interaction Enabled • Drag to Tilt</Text>
                    </View>

                    {/* Gamification Stats */}
                    <View style={styles.statsSection}>
                        <View style={styles.bondHeader}>
                            <View>
                                <Text style={styles.bondTitle}>Guardian Status</Text>
                                <Text style={styles.levelText}>Level {item.level} Bonded</Text>
                            </View>
                            <Ionicons name="heart" size={32} color={theme.colors.primary} />
                        </View>

                        <View style={styles.barContainer}>
                            <View style={styles.barLabelRow}>
                                <Text style={styles.barLabel}>Happiness</Text>
                                <Text style={styles.barValue}>{item.happiness}%</Text>
                            </View>
                            <View style={styles.barBg}>
                                <Animated.View style={[styles.barFill, { width: `${item.happiness}%`, backgroundColor: theme.colors.primary }]} />
                            </View>
                        </View>

                        <View style={styles.barContainer}>
                            <View style={styles.barLabelRow}>
                                <Text style={styles.barLabel}>Energy</Text>
                                <Text style={styles.barValue}>{Math.floor(item.experience)} / {item.level * 100} XP</Text>
                            </View>
                            <View style={styles.barBg}>
                                <Animated.View style={[styles.barFill, { width: `${expProgress}%`, backgroundColor: theme.colors.sparkle }]} />
                            </View>
                        </View>

                        <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
                            <Ionicons name="sparkles" size={24} color="#FFF" style={{ marginRight: 10 }} />
                            <Text style={styles.playButtonText}>Interact (+XP)</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Content Section */}
                    <View style={styles.contentSection}>
                        <View style={styles.headerInfo}>
                            <View>
                                <Text style={styles.seriesText}>{toy.series} Monster</Text>
                                <Text style={styles.nameText}>{toy.name}</Text>
                            </View>
                            <TouchableOpacity style={styles.shareButton}>
                                <Ionicons name="share-social" size={24} color={theme.colors.primary} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.descriptionBox}>
                            <Text style={styles.sectionTitle}>Character Lore</Text>
                            <Text style={styles.descriptionText}>
                                {toy.description}
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={handleDelete}
                        >
                            <Ionicons name="eye-off-outline" size={20} color={theme.colors.textTertiary} style={{ marginRight: 8 }} />
                            <Text style={styles.deleteButtonText}>Release to the Fairytale Forest</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF9FB',
    },
    errorContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        color: theme.colors.text,
        ...theme.typography.title,
    },
    backLink: {
        color: theme.colors.primary,
        marginTop: 20,
    },
    displayArea: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
    },
    pedestalContainer: {
        position: 'absolute',
        bottom: 80,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pedestalBase: {
        width: 280,
        height: 100,
        borderRadius: 140,
        backgroundColor: '#E0E0E0',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: '#FFF',
        ...theme.shadows.magic,
    },
    pedestalEdge: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 10,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    groundShadow: {
        position: 'absolute',
        top: -40,
        width: 220,
        height: 60,
        borderRadius: 110,
        backgroundColor: 'black',
        filter: 'blur(15px)',
    },
    reflectionFloor: {
        position: 'absolute',
        bottom: -60,
        width: 350,
        height: 120,
        borderRadius: 175,
        opacity: 0.5,
    },
    mainImage: {
        zIndex: 10,
    },
    playHint: {
        position: 'absolute',
        bottom: 30,
        ...theme.typography.small,
        color: theme.colors.textTertiary,
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    rarityBadgeContainer: {
        position: 'absolute',
        top: 110,
        right: 20,
        zIndex: 20,
    },
    rarityBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        ...theme.shadows.glow,
    },
    rarityText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase',
    },
    statsSection: {
        marginHorizontal: 20,
        padding: 24,
        backgroundColor: '#FFF',
        borderRadius: 32,
        ...theme.shadows.magic,
        marginBottom: 24,
        marginTop: 20,
    },
    bondHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    bondTitle: {
        ...theme.typography.title,
        color: theme.colors.text,
        fontSize: 20,
    },
    levelText: {
        ...theme.typography.caption,
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    barContainer: {
        marginBottom: 16,
    },
    barLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    barLabel: {
        ...theme.typography.small,
        color: theme.colors.textSecondary,
        fontWeight: '600',
    },
    barValue: {
        ...theme.typography.small,
        color: theme.colors.text,
        fontWeight: '700',
    },
    barBg: {
        height: 10,
        backgroundColor: '#F0F0F0',
        borderRadius: 5,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 5,
    },
    playButton: {
        backgroundColor: theme.colors.primary,
        height: 56,
        borderRadius: 28,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    playButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    contentSection: {
        padding: 24,
        paddingTop: 10,
    },
    headerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    seriesText: {
        ...theme.typography.caption,
        color: theme.colors.textTertiary,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    nameText: {
        color: theme.colors.text,
        ...theme.typography.heading,
        fontSize: 28,
    },
    shareButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#EEE',
    },
    descriptionBox: {
        marginBottom: 32,
    },
    sectionTitle: {
        color: theme.colors.text,
        ...theme.typography.title,
        fontSize: 18,
        marginBottom: 8,
    },
    descriptionText: {
        color: theme.colors.textSecondary,
        ...theme.typography.body,
        lineHeight: 24,
    },
    deleteButton: {
        height: 56,
        borderRadius: 28,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    deleteButtonText: {
        color: theme.colors.textTertiary,
        fontWeight: '600',
        fontSize: 14,
    },
});
