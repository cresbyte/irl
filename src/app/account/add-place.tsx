import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';

export default function AddPlace() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.back();
    }, 1000);
  };

  return (
    <Screen>
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Add Place</Text>
        </View>
        <View className="w-8" />
      </View>

      <View className="space-y-4">
        <Input 
          label="Name (Optional)" 
          placeholder="e.g. Gym, Mom's House"
        />
        <Input 
          label="Address" 
          placeholder="Search for address..."
          rightIcon={<Ionicons name="search" size={20} color="gray" />}
        />
        
        {/* Mock Map Placeholder */}
        <View className="h-48 bg-gray-200 rounded-2xl items-center justify-center mt-4">
            <Ionicons name="map" size={48} color="gray" />
            <Text className="text-gray-500 mt-2">Map View Placeholder</Text>
        </View>
      </View>

      <View className="flex-1 justify-end pb-8">
        <Button 
          title="Save Place" 
          onPress={handleSave} 
          isLoading={loading}
        />
      </View>
    </Screen>
  );
}
