import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from './Button';
import { Screen } from './Screen';

export default function AccountGenericScreen() {
  const router = useRouter();
  // We'll use this generic component for all placeholders for now to save space
  // in a real app these would be separate files, but for the "don't overengineer" constraint
  // I will create separate files that re-export this or just generic text.
  
  return (
    <Screen>
        <View className="items-center justify-center flex-1">
            <Text className="text-xl font-bold text-gray-900 mb-2">Work in Progress</Text>
             <Text className="text-gray-500 text-center mb-6">
                This feature is coming soon.
            </Text>
            <Button title="Go Back" variant="outline" onPress={() => router.back()} />
        </View>
    </Screen>
  );
}
