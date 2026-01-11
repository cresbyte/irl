import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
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
        <Text className="text-3xl font-bold text-gray-900">Welcome back</Text>
        <Text className="text-gray-500 mt-2 text-base">
          Sign in to continue your journey
        </Text>
      </View>

      <View className="space-y-4">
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
        
        <TouchableOpacity className="self-end">
          <Text className="text-blue-600 font-medium">Forgot Password?</Text>
        </TouchableOpacity>

        <Button 
          title="Sign In" 
          onPress={handleLogin} 
          isLoading={loading}
          className="mt-4"
        />
      </View>

      <View className="mt-8">
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-[1px] bg-gray-200" />
          <Text className="mx-4 text-gray-400">Or continue with</Text>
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
        <Text className="text-gray-500">Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
          <Text className="text-blue-600 font-bold">Sign up</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}
