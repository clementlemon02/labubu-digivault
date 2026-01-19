module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // Use a unique name to avoid "Duplicate plugin" error with worklets
            ['react-native-reanimated/plugin', {}, 'reanimated-fixed'],
        ],
    };
};
