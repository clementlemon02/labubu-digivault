import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CollectionItem, Toy, ToyCustomization } from '../types';

interface CollectionStore {
    collection: CollectionItem[];
    isLoading: boolean;

    // Actions
    loadCollection: () => Promise<void>;
    addToy: (toy: Toy) => Promise<void>;
    removeToy: (itemId: string) => Promise<void>;
    updateCustomization: (itemId: string, customization: ToyCustomization) => Promise<void>;
    playWithToy: (itemId: string) => Promise<void>;
    getItemById: (itemId: string) => CollectionItem | undefined;
    getToysBySeries: (series: string) => CollectionItem[];
    searchToys: (query: string) => CollectionItem[];
    clearCollection: () => Promise<void>;
    resetToScrapedData: () => Promise<void>;
}

const STORAGE_KEY = '@digivault:collection';

export const useCollection = create<CollectionStore>((set, get) => ({
    collection: [],
    isLoading: false,

    loadCollection: async () => {
        set({ isLoading: true });
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            if (data) {
                const parsed = JSON.parse(data);
                set({ collection: parsed, isLoading: false });
            } else {
                set({ isLoading: false });
            }
        } catch (error) {
            console.error('Failed to load collection:', error);
            set({ isLoading: false });
        }
    },

    addToy: async (toy: Toy) => {
        const newItem: CollectionItem = {
            id: `toy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            toy,
            acquiredAt: new Date().toISOString(),
            customization: {
                showParticles: true,
            },
            happiness: 50,    // Initial happiness
            experience: 0,
            level: 1,
            lastPlayedAt: new Date().toISOString(),
        };

        const updatedCollection = [...get().collection, newItem];
        set({ collection: updatedCollection });

        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCollection));
        } catch (error) {
            console.error('Failed to save collection:', error);
        }
    },

    removeToy: async (itemId: string) => {
        const updatedCollection = get().collection.filter(item => item.id !== itemId);
        set({ collection: updatedCollection });

        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCollection));
        } catch (error) {
            console.error('Failed to save collection:', error);
        }
    },

    updateCustomization: async (itemId: string, customization: ToyCustomization) => {
        const updatedCollection = get().collection.map(item =>
            item.id === itemId ? { ...item, customization } : item
        );
        set({ collection: updatedCollection });

        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCollection));
        } catch (error) {
            console.error('Failed to save customization:', error);
        }
    },

    playWithToy: async (itemId: string) => {
        const updatedCollection = get().collection.map(item => {
            if (item.id === itemId) {
                // Increase happiness and experience
                const newHappiness = Math.min(100, item.happiness + 5);
                const newExp = item.experience + 50;
                let newLevel = item.level;
                let remainingExp = newExp;

                // Simple level up logic: level * 100 exp needed for next level
                const expNeeded = newLevel * 100;
                if (remainingExp >= expNeeded) {
                    newLevel += 1;
                    remainingExp -= expNeeded;
                }

                return {
                    ...item,
                    happiness: newHappiness,
                    experience: remainingExp,
                    level: newLevel,
                    lastPlayedAt: new Date().toISOString(),
                };
            }
            return item;
        });

        set({ collection: updatedCollection });

        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCollection));
        } catch (error) {
            console.error('Failed to save play state:', error);
        }
    },

    getItemById: (itemId: string) => {
        return get().collection.find(item => item.id === itemId);
    },

    getToysBySeries: (series: string) => {
        if (series === 'All') return get().collection;
        return get().collection.filter(item => item.toy.series === series);
    },

    searchToys: (query: string) => {
        const lowerQuery = query.toLowerCase();
        return get().collection.filter(item =>
            item.toy.name.toLowerCase().includes(lowerQuery) ||
            item.toy.series.toLowerCase().includes(lowerQuery)
        );
    },

    clearCollection: async () => {
        set({ collection: [] });
        await AsyncStorage.removeItem(STORAGE_KEY);
    },

    resetToScrapedData: async () => {
        // This is a utility to force the vault to show one real Labubu if empty
        const { TOY_CATALOG } = require('../constants/toys');
        const firstToy = TOY_CATALOG[0];

        const newItem: CollectionItem = {
            id: `toy-reset-${Date.now()}`,
            toy: firstToy,
            acquiredAt: new Date().toISOString(),
            customization: { showParticles: true },
            happiness: 100,
            experience: 0,
            level: 5,
            lastPlayedAt: new Date().toISOString(),
        };

        set({ collection: [newItem] });
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([newItem]));
    },
}));
