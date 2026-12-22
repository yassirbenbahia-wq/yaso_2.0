import { router } from 'expo-router';
import { Button, Note, Screen } from '../../src/ui';
export default () => (
  <Screen title="Profile">
    <Note>Profiles arrive in Phase 4.</Note>
    <Button label="Settings" onPress={() => router.push('/settings')} />
  </Screen>
);
