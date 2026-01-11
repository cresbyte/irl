import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Card } from '../../components/Card';
import { ListGroup, ListItem } from '../../components/ListItem';
import { Screen } from '../../components/Screen';

export default function Safety() {
  const router = useRouter();

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Safety Center</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Card className="mb-6 p-4 bg-blue-50 border-blue-100" variant="flat">
            <View className="flex-row items-center mb-2">
                <Ionicons name="shield-checkmark" size={24} color="#2563EB" />
                <Text className="font-bold text-gray-900 ml-2 text-lg">Safety Toolkit</Text>
            </View>
            <Text className="text-gray-600 leading-5">
                Share your location with trusted contacts and get emergency help when you need it.
            </Text>
        </Card>

        <Text className="text-sm font-bold text-gray-500 uppercase mb-2 ml-4">Emergency Assistance</Text>
        <ListGroup>
             <ListItem 
                icon="alert-circle-outline" 
                title="Call Local Emergency" 
                subtitle="Call 911"
                iconColor="#DC2626"
                textColor="text-red-600"
                onPress={() => {}} 
            />
        </ListGroup>

        <Text className="text-sm font-bold text-gray-500 uppercase mb-2 ml-4">Trusted Contacts</Text>
        <ListGroup>
             <ListItem 
                icon="people-outline" 
                title="Manage Trusted Contacts" 
                subtitle="0 contacts added"
                onPress={() => {}} 
            />
             <ListItem 
                icon="share-outline" 
                title="Share Trip Status" 
                onPress={() => {}} 
            />
        </ListGroup>

      </ScrollView>
    </Screen>
  );
}
