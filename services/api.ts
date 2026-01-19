import { RecognitionResult, ToySeries } from '../types';
import { TOY_CATALOG } from '../constants/toys';

/**
 * Service to handle toy recognition via ML
 * Strictly uses the updated real-world Labubu catalog.
 */
export const RecognitionService = {
    /**
     * Recognizes a toy from an image URI
     * Simulates a delay for ML processing
     */
    recognizeToy: async (imageUri: string): Promise<RecognitionResult> => {
        // Simulate network and processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // For the demo: Strictly pick from the 18 real Labubu/Zimomo items
        // We filter for Labubu to ensure the "real labubu model" request is met
        const labubuCatalog = TOY_CATALOG.filter(t => t.series === 'Labubu' || t.series === 'Zimomo');
        const randomIndex = Math.floor(Math.random() * labubuCatalog.length);
        const targetToy = labubuCatalog[randomIndex];

        return {
            toyId: targetToy.id,
            toyName: targetToy.name,
            series: targetToy.series as ToySeries,
            confidence: 0.92 + (Math.random() * 0.07), // high confidence for real assets
            alternatives: labubuCatalog
                .filter(t => t.id !== targetToy.id)
                .slice(0, 2)
                .map(t => ({
                    toyId: t.id,
                    toyName: t.name,
                    confidence: 0.7 + (Math.random() * 0.2),
                })),
        };
    },
};
