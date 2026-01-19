import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useCollection } from '../../store/useCollection';
import { theme } from '../../constants/theme';

const { width, height } = Dimensions.get('window');

const BACKGROUND_COLORS = [
    '#0F0F0F', '#1A1A1A', '#FF6B9D', '#6B5FFF', '#FFD93D', '#4CAF50', '#2196F3'
];

const EFFECTS = [
    { id: 'sparkles', name: 'Sparkles', icon: 'sparkles-outline' },
    { id: 'glow', name: 'Glow', icon: 'sunny-outline' },
    { id: 'floating', name: 'Floating', icon: 'airplane-outline' },
    { id: 'neon', name: 'Neon', icon: 'flash-outline' },
];

export default function CustomizeScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const getItemById = useCollection((state) => state.getItemById);
    const updateCustomization = useCollection((state) => state.updateCustomization);

    const item = getItemById(id as string);

    if (!item) return null;

    const [bgColor, setBgColor] = useState(item.customization?.backgroundColor || '#0F0F0F');
    const [activeEffects, setActiveEffects] = useState<string[]>(item.customization?.effects || []);

    const toggleEffect = (effectId: string) => {
        Haptics.selectionAsync();
        if (activeEffects.includes(effectId)) {
            setActiveEffects(activeEffects.filter(e => e !== effectId));
        } else {
            setActiveEffects([...activeEffects, effectId]);
        }
    };

    const handleSave = async () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        await updateCustomization(id as string, {
            background: 'solid',
            backgroundColor: bgColor,
            effects: activeEffects,
            accessories: [], // Future placeholder
        });
        router.back();
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerTitle: `Customize ${item.toy.name}` }} />

            {/* Preview Area */}
            <View style={[styles.previewArea, { backgroundColor: bgColor }]}>
                <Image
                    source={{ uri: item.toy.imageUrl }}
                    style={styles.previewImage}
                    resizeMode="contain"
                />

                {/* Simplified Effect Overlays */}
                {activeEffects.includes('glow') && (
                    <View style={styles.glowOverlay} />
                )}
            </View>

            {/* Customization Toolbar */}
            <View style={styles.toolbar}>
                <Text style={styles.sectionTitle}>Background Color</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.colorScroll}>
                    {BACKGROUND_COLORS.map(color => (
                        <TouchableOpacity
                            key={color}
                            style={[
                                styles.colorCircle,
                                { backgroundColor: color },
                                bgColor === color && styles.colorCircleActive
                            ]}
                            onPress={() => {
                                Haptics.selectionAsync();
                                setBgColor(color);
                            }}
                        />
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>Visual Effects</Text>
                <View style={styles.effectsGrid}>
                    {EFFECTS.map(effect => (
                        <TouchableOpacity
                            key={effect.id}
                            style={[
                                styles.effectButton,
                                activeEffects.includes(effect.id) && styles.effectButtonActive
                            ]}
                            onPress={() => toggleEffect(effect.id)}
                        >
                            <Ionicons
                                name={effect.icon as any}
                                size={24}
                                color={activeEffects.includes(effect.id) ? '#FFF' : theme.colors.textSecondary}
                            />
                            <Text style={[
                                styles.effectName,
                                activeEffects.includes(effect.id) && styles.effectNameActive
                            ]}>{effect.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Apply Changes</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F0F0F',
    },
    previewArea: {
        height: height * 0.45,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    previewImage: {
        width: '70%',
        height: '70%',
        zIndex: 1,
    },
    glowOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        zIndex: 0,
    },
    toolbar: {
        flex: 1,
        backgroundColor: '#1A1A1A',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 24,
    },
    sectionTitle: {
        color: '#FFF',
        ...theme.typography.title,
        fontSize: 16,
        marginBottom: 16,
        marginTop: 8,
    },
    colorScroll: {
        flexGrow: 0,
        marginBottom: 24,
    },
    colorCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        marginRight: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    colorCircleActive: {
        borderColor: '#FFF',
    },
    effectsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 32,
    },
    effectButton: {
        width: (width - 72) / 2,
        backgroundColor: '#0F0F0F',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    effectButtonActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    effectName: {
        color: theme.colors.textSecondary,
        ...theme.typography.small,
        marginTop: 8,
        fontWeight: '600',
    },
    effectNameActive: {
        color: '#FFF',
    },
    saveButton: {
        backgroundColor: '#FFF',
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 'auto',
    },
    saveButtonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
