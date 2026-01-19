import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Image, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withRepeat,
    withSequence,
    withTiming,
    interpolate,
    Extrapolate,
    interpolateColor
} from 'react-native-reanimated';
import { CollectionItem } from '../types';
import { theme } from '../constants/theme';

interface ToyCardProps {
    item: CollectionItem;
    onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ToyCard: React.FC<ToyCardProps> = ({ item, onPress }) => {
    const { toy } = item;
    const scale = useSharedValue(1);
    const bounceY = useSharedValue(0);
    const floatAnim = useSharedValue(0);

    // Magical "Breathing" / Floating effect
    useEffect(() => {
        floatAnim.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 2500 }),
                withTiming(0, { duration: 2500 })
            ),
            -1,
            true
        );
    }, []);

    const rarityColor = theme.colors.rarity[toy.rarity.toLowerCase().replace(' ', '') as keyof typeof theme.colors.rarity] || theme.colors.primary;

    const isSecret = toy.rarity.toLowerCase() === 'secret';
    const secretColor = useSharedValue(0);

    useEffect(() => {
        if (isSecret) {
            secretColor.value = withRepeat(
                withTiming(1, { duration: 3000 }),
                -1,
                true
            );
        }
    }, [isSecret]);

    const secretGlowStyle = useAnimatedStyle(() => {
        if (!isSecret) return {};
        const colors = ['#FF99C8', '#FCF6BD', '#D0F4DE', '#A9DEF9', '#FF99C8'];
        const color = interpolateColor(
            secretColor.value,
            [0, 0.25, 0.5, 0.75, 1],
            colors
        );
        return {
            backgroundColor: color,
            opacity: 0.6,
            transform: [{ scale: interpolate(secretColor.value, [0, 0.5, 1], [1, 1.4, 1]) }],
        };
    });

    const animatedStyle = useAnimatedStyle(() => {
        const floatY = interpolate(floatAnim.value, [0, 1], [0, -8], Extrapolate.CLAMP);
        return {
            transform: [
                { scale: scale.value },
                { translateY: floatY + bounceY.value }
            ],
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
        bounceY.value = withSequence(
            withSpring(-20, { damping: 4, stiffness: 300 }),
            withSpring(0)
        );
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    return (
        <AnimatedPressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[styles.container, animatedStyle]}
        >
            <LinearGradient
                colors={['#FFFFFF', theme.colors.surfaceLight]}
                style={styles.gradient}
            >
                {/* Glow behind toy */}
                <Animated.View
                    style={[
                        styles.glow,
                        isSecret ? secretGlowStyle : { backgroundColor: rarityColor + '30' }
                    ]}
                />

                {/* Grounded Shadow in Card */}
                <View style={styles.cardGroundShadow} />

                <Image
                    source={{ uri: toy.imageUrl }}
                    style={styles.image}
                    resizeMode="contain"
                />

                <View style={styles.infoContainer}>
                    <View style={styles.topInfo}>
                        <Text style={styles.series} numberOfLines={1}>{toy.series}</Text>
                        <View style={styles.levelBadge}>
                            <Text style={styles.levelText}>Lv.{item.level}</Text>
                        </View>
                    </View>

                    <Text style={styles.name} numberOfLines={1}>{toy.name}</Text>

                    <View style={styles.footerInfo}>
                        <View style={[styles.rarityBadge, { backgroundColor: rarityColor + '20' }]}>
                            <Text style={[styles.rarityText, { color: rarityColor }]}>{toy.rarity}</Text>
                        </View>
                        <View style={styles.happinessContainer}>
                            <Ionicons name="heart" size={12} color="#FF99C8" />
                            <Text style={styles.happinessText}>{item.happiness}%</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </AnimatedPressable>
    );
};

// Add Ionicons to imports if missing
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
    container: {
        width: '47%',
        aspectRatio: 0.72,
        marginBottom: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        backgroundColor: '#FFF',
        ...theme.shadows.glow,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    gradient: {
        flex: 1,
        padding: theme.spacing.m,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    glow: {
        position: 'absolute',
        width: '120%',
        height: '60%',
        borderRadius: 100,
        top: '10%',
        filter: 'blur(30px)' as any,
    },
    image: {
        width: '95%',
        height: '60%',
        zIndex: 1,
    },
    cardGroundShadow: {
        position: 'absolute',
        bottom: '35%',
        width: '60%',
        height: 10,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 5,
        filter: 'blur(4px)' as any,
    },
    infoContainer: {
        width: '100%',
    },
    topInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },
    series: {
        ...theme.typography.caption,
        color: theme.colors.textTertiary,
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    levelBadge: {
        backgroundColor: 'rgba(0,0,0,0.05)',
        paddingHorizontal: 6,
        paddingVertical: 1,
        borderRadius: 8,
    },
    levelText: {
        fontSize: 10,
        fontWeight: '800',
        color: theme.colors.textSecondary,
    },
    name: {
        ...theme.typography.body,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: 6,
        fontSize: 15,
    },
    footerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    rarityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: theme.borderRadius.full,
    },
    rarityText: {
        fontSize: 9,
        fontWeight: '900',
        textTransform: 'uppercase',
    },
    happinessContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    happinessText: {
        fontSize: 10,
        fontWeight: '700',
        color: theme.colors.textSecondary,
    },
});
