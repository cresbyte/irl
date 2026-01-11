import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ListGroup, ListItem } from '../../components/ListItem';
import { Screen } from '../../components/Screen';

export default function SavedPlaces() {
  const router = useRouter();

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Saved Places</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ListGroup>
             <ListItem 
                icon="home-outline" 
                title="Home" 
                subtitle="Add home address"
                onPress={() => {}} 
            />
             <ListItem 
                icon="briefcase-outline" 
                title="Work" 
                subtitle="Add work address"
                onPress={() => {}} 
            />
        </ListGroup>

        <Text className="text-sm font-bold text-gray-500 uppercase mb-2 ml-4">Other Places</Text>
        <ListGroup>
             <ListItem 
                icon="star-outline" 
                title="Favorite Cafe" 
                subtitle="123 Mocha Ave"
                onPress={() => {}} 
            />
             <ListItem 
                icon="fitness-outline" 
                title="Gym" 
                subtitle="789 Iron St"
                onPress={() => {}} 
            />
        </ListGroup>

        <TouchableOpacity 
            onPress={() => router.push("/account/add-place")}
            className="flex-row items-center justify-center p-4"
        >
            <Ionicons name="add" size={24} color="#2563EB" />
            <Text className="text-blue-600 font-bold ml-2 text-lg">Add a New Place</Text>
        </TouchableOpacity>

      </ScrollView>
    </Screen>
  );
}
