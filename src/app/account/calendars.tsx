import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { ListGroup } from '../../components/ListItem';
import { Screen } from '../../components/Screen';

export default function Calendars() {
  const router = useRouter();
  const [sync, setSync] = useState(false);

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Calendars</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <ListGroup>
             <View className="flex-row items-center justify-between bg-white p-4 rounded-2xl">
                <View className="flex-row items-center flex-1 mr-4">
                    <View className="mr-4 w-8 items-center">
                        <Ionicons name="calendar-outline" size={22} color="#4B5563" />
                    </View>
                    <View className="flex-1">
                        <Text className="text-base font-medium text-gray-900">Sync Local Calendar</Text>
                    </View>
                </View>
                <Switch 
                    value={sync} 
                    onValueChange={setSync}
                    trackColor={{ false: "#767577", true: "#2563EB" }}
                />
             </View>
        </ListGroup>

        <Text className="px-4 text-gray-500 leading-5">
            Syncing your local calendar allows us to suggest events that fit your schedule and prevent double-booking. 
            We do not store your calendar details on our servers.
        </Text>

      </ScrollView>
    </Screen>
  );
}
