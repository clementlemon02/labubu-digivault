import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    useWindowDimensions,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withSequence,
    Easing,
} from 'react-native-reanimated';
import { RecognitionService } from '../../services/api';
import { useCollection } from '../../store/useCollection';
import { getToyById } from '../../constants/toys';
import { theme } from '../../constants/theme';

export default function ScanScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [isProcessing, setIsProcessing] = useState(false);
    const cameraRef = useRef<any>(null);
    const router = useRouter();
    const addToy = useCollection((state) => state.addToy);
    const { width } = useWindowDimensions();

    // Portal Animation
    const portalRotation = useSharedValue(0);
    const portalScale = useSharedValue(1);

    useEffect(() => {
        portalRotation.value = withRepeat(
            withTiming(360, { duration: 8000, easing: Easing.linear }),
            -1,
            false
        );
    }, []);

    const portalStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { rotate: `${portalRotation.value}deg` },
                { scale: portalScale.value }
            ],
        };
    });

    if (!permission) {
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Ionicons name="lock-open-outline" size={80} color={theme.colors.primary} />
                <Text style={styles.permissionText}>The Portal is locked</Text>
                <Text style={styles.permissionSub}>Unlock camera access to summon new friends</Text>
                <TouchableOpacity
                    style={styles.permissionButton}
                    onPress={requestPermission}
                >
                    <Text style={styles.permissionButtonText}>Open the Portal</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleCapture = async () => {
        if (cameraRef.current && !isProcessing) {
            setIsProcessing(true);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

            try {
                // Pulse animation on capture
                portalScale.value = withSequence(
                    withTiming(1.2, { duration: 200 }),
                    withTiming(1, { duration: 200 })
                );

                const photo = await cameraRef.current.takePictureAsync({
                    quality: 0.8,
                });

                const result = await RecognitionService.recognizeToy(photo.uri);

                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

                const toyTemplate = getToyById(result.toyId);
                if (toyTemplate) {
                    await addToy(toyTemplate);
                    Alert.alert(
                        "Summoning Success!",
                        `${result.toyName} has emerged from the portal!`,
                        [{ text: "Visit Vault", onPress: () => router.push('/') }]
                    );
                }
            } catch (error) {
                Alert.alert("Portal Flutter", "The connection was weak. Try channeling again!");
            } finally {
                setIsProcessing(false);
            }
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFill}
                ref={cameraRef}
                facing="back"
            />

            <View style={styles.overlay}>
                {/* Fairy Portal Frame */}
                <View style={[styles.portalContainer, { width: width * 0.8, height: width * 0.8 }]}>
                    <Animated.View style={[styles.portalRing, { borderRadius: width * 0.4 }, portalStyle]}>
                        <View style={[styles.portalJewel, { left: '45%' }]} />
                        <View style={[styles.portalJewel, { top: '50%', left: -8, backgroundColor: theme.colors.secondary }]} />
                        <View style={[styles.portalJewel, { bottom: 10, right: '30%', backgroundColor: theme.colors.magic }]} />
                    </Animated.View>

                    {isProcessing && (
                        <View style={[styles.processingOverlay, { borderRadius: width * 0.4 }]}>
                            <ActivityIndicator size="large" color={theme.colors.primary} />
                            <Text style={styles.processingText}>Summoning Magic...</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.instructionText}>
                    Place your friend in the circle
                </Text>

                <View style={styles.controls}>
                    <View style={{ width: 60 }} />

                    <TouchableOpacity
                        style={[styles.captureButton, isProcessing && styles.captureButtonDisabled]}
                        onPress={handleCapture}
                        disabled={isProcessing}
                    >
                        <View style={styles.captureInner}>
                            <Ionicons name="sparkles" size={32} color="#FFF" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.galleryButton}
                        onPress={() => { }}
                    >
                        <Ionicons name="images-outline" size={26} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    permissionContainer: {
        flex: 1,
        backgroundColor: '#FFF9FB',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    permissionText: {
        ...theme.typography.title,
        color: theme.colors.text,
        marginTop: 24,
    },
    permissionSub: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 32,
    },
    permissionButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 30,
        ...theme.shadows.magic,
    },
    permissionButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    portalContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    portalRing: {
        width: '100%',
        height: '100%',
        borderWidth: 4,
        borderColor: theme.colors.primary,
        borderStyle: 'dashed',
    },
    portalJewel: {
        position: 'absolute',
        top: -8,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#FFF',
        ...theme.shadows.glow,
    },
    processingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.85)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    processingText: {
        marginTop: 16,
        color: theme.colors.primary,
        fontWeight: 'bold',
        fontSize: 18,
    },
    instructionText: {
        color: '#FFF',
        marginTop: 40,
        ...theme.typography.title,
        fontSize: 20,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowRadius: 10,
    },
    controls: {
        position: 'absolute',
        bottom: 80,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 40,
    },
    captureButton: {
        width: 84,
        height: 84,
        borderRadius: 42,
        backgroundColor: 'rgba(255,255,255,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 6,
    },
    captureInner: {
        width: '100%',
        height: '100%',
        borderRadius: 40,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        ...theme.shadows.magic,
    },
    captureButtonDisabled: {
        opacity: 0.5,
    },
    galleryButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(0,0,0,0.4)',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
