import { Toy, ToySeries, ToyRarity } from '../types';

/**
 * Filtered Catalog: Only "Living Monsters" (Toys/Figures)
 * Removed non-monster items like bags, stickers, and bottles.
 */
export const TOY_CATALOG: Toy[] = [
    {
        id: "zimomo-warm-sweater",
        name: "Warm Sweater Zimomo",
        series: "Zimomo",
        rarity: "Rare",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20251209_100149_133447____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "ZIMOMO has donned a cozy warm sweater, ready for the winter magic. A physical vinyl soul.",
    },
    {
        id: "labubu-summer-ride",
        name: "Summer Ride Labubu",
        series: "Labubu",
        rarity: "Rare",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20250812_160219_116270____20250812-155719_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "On a breezy summer day, Labubu finds adventure on wheels. Dynamic and full of life.",
    },
    {
        id: "labubu-mega-chopper",
        name: "MEGA 400% TONY TONY CHOPPER",
        series: "Labubu",
        rarity: "Secret",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20250417_143420_347163____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "A legendary crossover where Labubu meets the world of pirates. Imposing and powerful.",
    },
    {
        id: "labubu-wings-fortune",
        name: "Wings of Fortune",
        series: "Labubu",
        rarity: "Common",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20241009_162800_272280____20241009-161957_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "A soft, plush version of Labubu with mystical wings. Ready to fly into your heart.",
    },
    {
        id: "labubu-chill-vinyl",
        name: "Time to Chill Doll",
        series: "Labubu",
        rarity: "Rare",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/1_NI0jRK7JpO_1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "Labubu in a relaxed state, reminding us to take it slow in the monster world.",
    },
    {
        id: "labubu-yoga-series",
        name: "Lazy Yoga Labubu",
        series: "Labubu",
        rarity: "Common",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20240806_091346_051051____10-1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "Even monsters need their zen. Labubu practicing mindfulness and flexibility.",
    },
    {
        id: "labubu-found-you",
        name: "I Found You Doll",
        series: "Labubu",
        rarity: "Rare",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20231221_190626_938803__1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "The moment of discovery! A large vinyl face doll capturing pure emotion.",
    },
    {
        id: "labubu-angel-clouds",
        name: "Angel in Clouds",
        series: "Labubu",
        rarity: "Secret",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20241023_140408_414977____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "An ethereal presence floating among the clouds. Rare and divine.",
    },
    {
        id: "labubu-mega-winter",
        name: "MEGA 1000% Winter Holiday",
        series: "Labubu",
        rarity: "Secret",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20251113_165538_691553____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "The crown jewel of winter. A massive, high-detail collectible for true guardians.",
    },
    {
        id: "labubu-thanksgiving",
        name: "Thanksgiving Labubu",
        series: "Labubu",
        rarity: "Rare",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20251111_150226_012100____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "A monster full of gratitude and warmth. Celebration of seasonal magic.",
    },
    {
        id: "labubu-1am-series",
        name: "1:00 A.M. Series Figure",
        series: "Labubu",
        rarity: "Common",
        imageUrl: "https://prod-eurasian-res.popmart.com/default/20251111_150627_775349____1_____1200x1200.jpg?x-oss-process=image/resize,p_40,format,webp",
        description: "What do monsters do at 1 AM? This series reveals their secret midnight lives.",
    },
];

export const getToysBySeries = (series: ToySeries): Toy[] => {
    return TOY_CATALOG.filter(toy => toy.series === series);
};

export const getToyById = (id: string): Toy | undefined => {
    return TOY_CATALOG.find(toy => toy.id === id);
};

export const getToysByRarity = (rarity: ToyRarity): Toy[] => {
    return TOY_CATALOG.filter(toy => toy.rarity === rarity);
};

export const SERIES_LIST: ToySeries[] = ['Labubu', 'Zimomo', 'Skullpanda', 'Dimoo', 'Molly', 'Vrybaby', 'Other'];

export const RARITY_LIST: ToyRarity[] = ['Common', 'Rare', 'Ultra Rare', 'Secret', 'Hidden'];
