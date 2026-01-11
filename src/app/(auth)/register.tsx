import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    // Fake auth delay
    setTimeout(() => {
      setLoading(false);
      router.replace("/(tabs)/home");
    }, 1500);
  };

  return (
    <Screen>
      <View className="mt-10 mb-8">
        <Text className="text-3xl font-bold text-gray-900">Create account</Text>
        <Text className="text-gray-500 mt-2 text-base">
          Start meeting people IRL today
        </Text>
      </View>

      <View className="space-y-4">
        <Input 
          label="Full Name" 
          placeholder="Luka..."
        />
        <Input 
          label="Email address" 
          placeholder="hello@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input 
          label="Password" 
          placeholder="••••••••"
          secureTextEntry
        />
        
        <Button 
          title="Create Account" 
          onPress={handleRegister} 
          isLoading={loading}
          className="mt-4"
        />
      </View>

      <View className="mt-8">
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-[1px] bg-gray-200" />
          <Text className="mx-4 text-gray-400">Or sign up with</Text>
          <View className="flex-1 h-[1px] bg-gray-200" />
        </View>

        <View className="flex-row gap-4">
          <Button 
            title="Google" 
            variant="outline" 
            className="flex-1" 
            onPress={() => {}} 
          />
          <Button 
            title="Apple" 
            variant="outline" 
            className="flex-1" 
            onPress={() => {}} 
          />
        </View>
      </View>

      <View className="flex-1 justify-end pb-8 flex-row justify-center">
        <Text className="text-gray-500">Already have an account? </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-blue-600 font-bold">Sign in</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}
