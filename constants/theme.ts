export const theme = {
    colors: {
        // Fairytale Brand colors - Bright, Whimsical
        primary: '#FF99C8',        // Blossom Pink
        primaryDark: '#FF70AF',
        primaryLight: '#FFC2E0',

        secondary: '#FCF6BD',      // Sun-kissed Yellow
        secondaryDark: '#F9E52C',
        secondaryLight: '#FFFBD9',

        magic: '#D0F4DE',          // Mint Meadow
        sparkle: '#A9DEF9',        // Sky Dust

        // Fairytale backgrounds (Light & Whimsical)
        dark: '#FFFFFF',           // Pure Fairy White
        surface: '#FFF9FB',        // Soft Rosy White
        surfaceLight: '#FFF0F5',   // Lavender Blush
        glass: 'rgba(255, 255, 255, 0.7)', // Stronger glass for light mode

        // Magical Gradients
        gradients: {
            magic: ['#FF99C8', '#FCF6BD'],
            aurora: ['#D0F4DE', '#A9DEF9', '#E4C1F9'],
            sunset: ['#FF99C8', '#FCF6BD', '#FFFFFF'],
        },

        // Text
        text: '#4A4A4A',           // Soft Graphite (Better contrast for light)
        textSecondary: '#7F7F7F',
        textTertiary: '#A0A0A0',

        // Rarity colors (Vibrant variants)
        rarity: {
            common: '#BDBDBD',
            rare: '#4FC3F7',
            ultraRare: '#BA68C8',
            secret: '#FDD835',
            hidden: '#FF8A65',
        },
    },

    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },

    borderRadius: {
        s: 12,
        m: 20,
        l: 30,
        full: 9999,
    },

    typography: {
        heading: {
            fontSize: 34,
            fontWeight: '800' as const,
            lineHeight: 40,
            letterSpacing: -0.5,
        },
        title: {
            fontSize: 26,
            fontWeight: '700' as const,
            lineHeight: 32,
        },
        body: {
            fontSize: 16,
            fontWeight: '400' as const,
            lineHeight: 24,
        },
        caption: {
            fontSize: 14,
            fontWeight: '400' as const,
            lineHeight: 20,
            letterSpacing: 0.5,
        },
        small: {
            fontSize: 12,
            fontWeight: '500' as const,
            lineHeight: 16,
        },
    },

    shadows: {
        magic: {
            shadowColor: '#FF99C8',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 8,
        },
        glow: {
            shadowColor: '#FCF6BD',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.5,
            shadowRadius: 15,
            elevation: 5,
        }
    },
};

export type Theme = typeof theme;
