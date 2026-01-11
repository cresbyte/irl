import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';

export default function PersonalInfo() {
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
             <Text className="text-lg font-bold text-gray-900">Personal Info</Text>
        </View>
        <View className="w-8" />
      </View>

      <View className="space-y-4">
        <Input 
          label="First Name" 
          defaultValue="Luka"
        />
        <Input 
          label="Last Name" 
          defaultValue=""
          placeholder="Enter last name"
        />
        <Input 
          label="Email" 
          defaultValue="luka@example.com"
          keyboardType="email-address"
        />
        <Input 
          label="Phone Number" 
          defaultValue="+1 555 012 3456"
          keyboardType="phone-pad"
        />
      </View>

      <View className="flex-1 justify-end pb-8">
        <Button 
          title="Save Changes" 
          onPress={handleSave} 
          isLoading={loading}
        />
      </View>
    </Screen>
  );
}
