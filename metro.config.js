// Konfigurasi Metro agar Firebase JS SDK berjalan di Expo / React Native
// (mengatasi error "Component auth has not been registered yet").
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.sourceExts.push('cjs');
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
