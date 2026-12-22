import { useTheme } from '../../src/theme';
import { Button, Screen } from '../../src/ui';
export default function Settings() {
  const { isDark, toggle } = useTheme();
  return (
    <Screen title="Settings">
      <Button label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onPress={toggle} />
    </Screen>
  );
}
