import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { ListGroup, ListItem } from '../../components/ListItem';
import { Screen } from '../../components/Screen';

export default function Privacy() {
  const router = useRouter();
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [emailSearch, setEmailSearch] = useState(true);

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Privacy</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Text className="text-sm font-bold text-gray-500 uppercase mb-2 ml-4">Visibility</Text>
        <ListGroup>
             <View className="flex-row items-center justify-between bg-white p-4 rounded-t-2xl border-b border-gray-100">
                <View className="flex-row items-center">
                    <View className="mr-4 w-8 items-center">
                        <Ionicons name="eye-outline" size={22} color="#4B5563" />
                    </View>
                    <Text className="text-base font-medium text-gray-900">Show Online Status</Text>
                </View>
                <Switch 
                    value={onlineStatus} 
                    onValueChange={setOnlineStatus}
                    trackColor={{ false: "#767577", true: "#2563EB" }}
                />
             </View>
             
             <View className="flex-row items-center justify-between bg-white p-4 rounded-b-2xl">
                <View className="flex-row items-center">
                    <View className="mr-4 w-8 items-center">
                        <Ionicons name="search-outline" size={22} color="#4B5563" />
                    </View>
                    <Text className="text-base font-medium text-gray-900">Allow Search by Email</Text>
                </View>
                <Switch 
                    value={emailSearch} 
                    onValueChange={setEmailSearch}
                    trackColor={{ false: "#767577", true: "#2563EB" }}
                />
             </View>
        </ListGroup>

        <ListGroup>
             <ListItem 
                icon="ban-outline" 
                title="Blocked Contacts" 
                subtitle="No blocked contacts"
                onPress={() => {}} 
            />
        </ListGroup>
        
        <Text className="px-4 text-xs text-gray-400">
            Control who can see your profile and activity. Changes are applied immediately.
        </Text>

      </ScrollView>
    </Screen>
  );
}
