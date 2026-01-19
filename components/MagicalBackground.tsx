import React, { useMemo } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Canvas, Group, Circle, vec, LinearGradient, Blur } from '@shopify/react-native-skia';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    withSequence,
    interpolate
} from 'react-native-reanimated';
import { theme } from '../constants/theme';

const { width, height } = Dimensions.get('window');

/**
 * A fairytale background with floating soft petals/bubbles and warm daylight gradients.
 */
export const MagicalBackground = () => {
    const particles = useMemo(() => {
        return Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 10 + 5,
            duration: Math.random() * 6000 + 4000,
            color: i % 2 === 0 ? theme.colors.primaryLight : theme.colors.secondaryLight,
        }));
    }, []);

    return (
        <View style={styles.container}>
            {/* Soft Daylight Aurora Base */}
            <Canvas style={styles.canvas}>
                <Group>
                    <Circle cx={width * 0.5} cy={height * 0.2} r={width * 0.8}>
                        <LinearGradient
                            start={vec(0, 0)}
                            end={vec(width, height)}
                            colors={[theme.colors.surfaceLight, theme.colors.surface, '#FFFFFF']}
                        />
                        <Blur blur={40} />
                    </Circle>
                    <Circle cx={width * 0.1} cy={height * 0.8} r={width * 0.6}>
                        <LinearGradient
                            start={vec(0, 0)}
                            end={vec(width, height)}
                            colors={[theme.colors.secondaryLight, theme.colors.surface]}
                        />
                        <Blur blur={50} />
                    </Circle>
                </Group>
            </Canvas>

            {/* Floating Soft Bubbles/Petals */}
            {particles.map((p) => (
                <Sparkle key={p.id} particle={p} />
            ))}
        </View>
    );
};

const Sparkle = ({ particle: p }: { particle: any }) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(0);
    const translateX = useSharedValue(0);

    React.useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.4, { duration: p.duration / 2 }),
                withTiming(0.1, { duration: p.duration / 2 })
            ),
            -1,
            true
        );
        translateY.value = withRepeat(
            withTiming(-height, { duration: p.duration * 2 }),
            -1,
            false
        );
        translateX.value = withRepeat(
            withSequence(
                withTiming(20, { duration: p.duration / 2 }),
                withTiming(-20, { duration: p.duration / 2 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateY: translateY.value },
            { translateX: translateX.value }
        ],
        left: p.x,
        top: height, // Start from bottom
    }));

    return (
        <Animated.View
            style={[
                styles.sparkle,
                {
                    width: p.size,
                    height: p.size,
                    borderRadius: p.size / 2,
                    backgroundColor: p.color,
                },
                animatedStyle,
            ]}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: theme.colors.dark,
        zIndex: -1,
    },
    canvas: {
        ...StyleSheet.absoluteFillObject,
    },
    sparkle: {
        position: 'absolute',
        shadowColor: '#FFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 2,
    },
});
