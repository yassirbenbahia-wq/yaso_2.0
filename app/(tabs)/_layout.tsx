import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTheme } from '../../src/theme';

const tabs = [['home', 'Home', 'home'], ['shorts', 'Shorts', 'play'], ['create', 'Create', 'add-circle'], ['explore', 'Explore', 'search'], ['profile', 'Profile', 'person']] as const;

export default function Layout() {
  const { c } = useTheme();
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.accent, tabBarInactiveTintColor: c.muted, tabBarStyle: { backgroundColor: c.card, borderTopWidth: 0 } }}>
      {tabs.map(([name, title, icon]) => (
        <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color, size }) => <Ionicons name={icon} color={color} size={size} /> }} />
      ))}
    </Tabs>
  );
}
