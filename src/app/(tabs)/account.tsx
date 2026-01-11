import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { ListGroup, ListItem } from '../../components/ListItem';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';

export default function Account() {
  const router = useRouter();

  return (
    <Screen className="bg-background pb-0">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40, paddingTop: 60 }}>
        
        {/* Header - Avatar */}
        <View className="items-center mb-8 px-4">
            <View className="relative">
                <View className="w-24 h-24 bg-white rounded-full items-center justify-center mb-4 overflow-hidden border-2 border-primary/20 shadow-sm">
                    <Ionicons name="person" size={48} color="#B0B0B0" />
                </View>
                <TouchableOpacity className="absolute bottom-4 right-0 bg-white p-2 rounded-full shadow-sm border border-gray-100">
                     <Ionicons name="camera" size={16} color="black" />
                </TouchableOpacity>
            </View>
            <Text variant="h2" className="font-bold">Luka</Text>
            <Text variant="body" className="text-gray-500">+1 555 012 3456</Text>
        </View>

        <View className="px-4">
            {/* Group 1: Personal */}
            <ListGroup>
                <ListItem 
                    icon="person-outline" 
                    title="Personal Info" 
                    onPress={() => router.push("/account/personal-info")} 
                />
                <ListItem 
                    icon="shield-checkmark-outline" 
                    title="Safety" 
                    onPress={() => router.push("/account/safety")} 
                />
                <ListItem 
                    icon="lock-closed-outline" 
                    title="Login & Security" 
                    onPress={() => router.push("/account/security")} 
                />
                <ListItem 
                    icon="eye-off-outline" 
                    title="Privacy" 
                    onPress={() => router.push("/account/privacy")} 
                />
            </ListGroup>

            {/* Group 2: Places */}
            <ListGroup>
                <ListItem 
                    icon="bookmark-outline" 
                    title="Saved Places" 
                    onPress={() => router.push("/account/saved-places")} 
                />
                <ListItem 
                    icon="add-circle-outline" 
                    title="Add Place" 
                    onPress={() => router.push("/account/add-place")} 
                />
            </ListGroup>

            {/* Group 3: Preferences */}
            <ListGroup>
                <ListItem 
                    icon="globe-outline" 
                    title="Language" 
                    subtitle="English (US)" 
                    onPress={() => router.push("/account/language")} 
                />
                <ListItem 
                    icon="calendar-outline" 
                    title="Calendars" 
                    onPress={() => router.push("/account/calendars")} 
                />
            </ListGroup>

            {/* Group 4: Actions */}
            <ListGroup>
                <ListItem 
                    icon="log-out-outline" 
                    title="Log Out" 
                    showChevron={false} 
                    onPress={() => router.replace("/")}
                />
                <ListItem 
                    icon="trash-outline" 
                    title="Delete Account" 
                    textColor="text-red-600"
                    iconColor="#DC2626"
                    showChevron={false} 
                    onPress={() => {}}
                />
            </ListGroup>

            <Text variant="caption" className="text-center text-gray-400 mt-4 mb-8">
                Version 1.0.0 (Build 104)
            </Text>
        </View>

      </ScrollView>
    </Screen>
  );
}
