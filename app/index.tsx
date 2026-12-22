import { router } from 'expo-router';
import { Image } from 'react-native';
import { Button, Note, Screen } from '../src/ui';
export default () => (
  <Screen title="YASO">
    <Image source={require('../assets/logo.png')} accessibilityLabel="YASO logo" style={{ width: 200, height: 200, alignSelf: 'center' }} />
    <Note>Photos, shorts and long videos in one place.</Note>
    <Button label="Log in" onPress={() => router.push('/login')} />
    <Button label="Create account" onPress={() => router.push('/signup')} />
    <Button label="Preview the app" onPress={() => router.push('/home')} />
  </Screen>
);
