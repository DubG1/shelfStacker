import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  return (
    <SafeAreaView className="mt-20 h-full items-center">
      <Text className="text-6xl text-blue-700">Einkaufsliste</Text>
      <View className="mt-10 flex-row items-center gap-4 ">
        <Text className="border-2 p-2 text-3xl">Content</Text>
      </View>
    </SafeAreaView>
  );
}
