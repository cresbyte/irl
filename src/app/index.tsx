import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { View } from "react-native";
import { Button } from "../components/Button";
import { Screen } from "../components/Screen";
import { Text } from "../components/Text";

export default function Index() {
  const router = useRouter();

  return (
    <Screen className="justify-between pb-10 bg-background">
      <View className="flex-1 items-center justify-center">
        <View className="w-32 h-32 bg-white rounded-full items-center justify-center mb-8 shadow-sm shadow-primary/20">
          <Ionicons name="people" size={64} color="#2563EB" />
        </View>
        <Text variant="h1" className="mb-2 text-center">
          IRL Connect
        </Text>
        <Text variant="body" className="text-center px-8 text-gray-500">
          Connect with people around you. No swiping, just meeting.
        </Text>
      </View>

      <View className="w-full space-y-4">
        <Button 
            title="Get Started" 
            size="lg" 
            variant="primary"
            onPress={() => router.push("/(auth)/register")} 
            className="shadow-lg shadow-primary/30"
        />
        <Button 
            title="I have an account" 
            variant="ghost" 
            onPress={() => router.push("/(auth)/login")} 
        />
      </View>
    </Screen>
  );
}