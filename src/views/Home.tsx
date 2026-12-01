import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  return (
    <SafeAreaView className="mt-20 h-full items-center">
      <Text className="text-xl">Einkaufsliste</Text>
    </SafeAreaView>
  );
}
