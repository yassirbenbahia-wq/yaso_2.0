#!/bin/sh
set -e
npm install expo@latest
npx expo install expo-router react react-native react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar expo-splash-screen @expo/vector-icons @react-native-async-storage/async-storage react-native-url-polyfill @supabase/supabase-js react-hook-form zod @hookform/resolvers
npx expo install typescript @types/react eslint eslint-config-expo -- --save-dev
