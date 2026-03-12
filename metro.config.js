const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add 'cjs' support for Firebase and other libraries
config.resolver.sourceExts.push('cjs');

// Fix for Firebase Auth: Disable unstable_enablePackageExports
// This prevents the "Component auth has not been registered yet" error
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
