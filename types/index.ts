export type ToyRarity = 'Common' | 'Rare' | 'Ultra Rare' | 'Secret' | 'Hidden';

export type ToySeries = 'Labubu' | 'Zimomo' | 'Skullpanda' | 'Dimoo' | 'Molly' | 'Vrybaby' | 'Other';

export interface Toy {
  id: string;
  name: string;
  series: ToySeries;
  rarity: ToyRarity;
  imageUrl: string;
  description?: string;
}

export interface ToyCustomization {
  backgroundColor?: string;
  secondaryColor?: string;
  showParticles: boolean;
  accessory?: string;
}

export interface CollectionItem {
  id: string; // Unique instance ID
  toy: Toy;
  acquiredAt: string;
  customization: ToyCustomization;
  happiness: number;      // 0-100
  experience: number;     // 0-1000
  level: number;          // 1-50
  lastPlayedAt: string;
}

export interface RecognitionResult {
  toyId: string;
  toyName: string;
  confidence: number;
  series: ToySeries;
  alternatives?: Array<{
    toyId: string;
    toyName: string;
    confidence: number;
  }>;
}
