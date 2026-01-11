import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';

export default function ScheduleEvent() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSchedule = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.back();
    }, 1500);
  };

  return (
    <Screen>
      <View className="flex-row items-center mb-6 mt-2">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-gray-900">Schedule Event</Text>
      </View>

      <View className="space-y-4">
        <Input 
          label="Event Name" 
          placeholder="e.g. Weekly Hiking"
        />
        <Input 
          label="Location" 
          placeholder="e.g. Central Park"
        />
        <Input 
          label="Date & Time" 
          placeholder="e.g. Tomorrow at 10 AM"
        />
        
        <Text className="text-sm font-medium text-gray-700 ml-1">Notes</Text>
        <Input 
            placeholder="Add some details..."
            multiline
            numberOfLines={4}
            className="h-32 py-3"
            containerClassName="mt-0"
        />
      </View>

      <View className="flex-1 justify-end pb-8">
        <Button 
          title="Schedule Event" 
          onPress={handleSchedule} 
          isLoading={loading}
        />
      </View>
    </Screen>
  );
}
