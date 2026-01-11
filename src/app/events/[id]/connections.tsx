import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Button } from '../../../components/Button';
import { Screen } from '../../../components/Screen';
import { Text } from '../../../components/Text';

export default function EventConnections() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  // Mock data for people who attended the event
  const attendees = [
    { id: 1, name: "Sarah J.", role: "Coffee Lover", verified: true },
    { id: 2, name: "Mike T.", role: "Hiker", verified: true },
    { id: 3, name: "Emma W.", role: "New in town", verified: false },
    { id: 4, name: "Alex R.", role: "Techie", verified: true },
    { id: 5, name: "James L.", role: "Visitor", verified: false },
  ];

  return (
    <Screen className="bg-background pb-0">
      {/* Header */}
      <View className="flex-row items-center justify-between mt-2 mb-6">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text variant="h3" className="flex-1 text-center mr-6">Connections</Text>
      </View>

      <View className="mb-6">
        <Text variant="h1" className="mb-2">Who was there?</Text>
        <Text variant="body" className="text-gray-500">
            Connect with people you met at the event.
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row flex-wrap justify-between">
            {attendees.map((person) => (
                <View key={person.id} className="w-[48%] bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100 items-center">
                    <View className="w-20 h-20 bg-gray-200 rounded-full mb-3 relative">
                        {person.verified && (
                            <View className="absolute bottom-0 right-0 bg-primary rounded-full p-1 border-2 border-white">
                                <Ionicons name="checkmark" size={10} color="white" />
                            </View>
                        )}
                    </View>
                    
                    <Text variant="h3" className="text-base mb-0.5">{person.name}</Text>
                    <Text variant="label" className="normal-case font-normal text-gray-400 mb-4">{person.role}</Text>
                    
                    <Button 
                        title="Msg" 
                        size="sm" 
                        variant="secondary" 
                        onPress={() => router.push(`/chat/${person.id}`)}
                        className="w-full h-9"
                    />
                </View>
            ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
