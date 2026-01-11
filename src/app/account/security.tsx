import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { ListGroup, ListItem } from '../../components/ListItem';
import { Screen } from '../../components/Screen';

export default function Security() {
  const router = useRouter();
  const [biometrics, setBiometrics] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Login & Security</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <ListGroup>
             <ListItem 
                icon="key-outline" 
                title="Change Password" 
                onPress={() => {}} 
            />
        </ListGroup>

        <Text className="text-sm font-bold text-gray-500 uppercase mb-2 ml-4">Authentication</Text>
        <ListGroup>
             <View className="flex-row items-center justify-between bg-white p-4 rounded-t-2xl border-b border-gray-100">
                <View className="flex-row items-center">
                    <View className="mr-4 w-8 items-center">
                        <Ionicons name="finger-print-outline" size={22} color="#4B5563" />
                    </View>
                    <Text className="text-base font-medium text-gray-900">Biometric Login</Text>
                </View>
                <Switch 
                    value={biometrics} 
                    onValueChange={setBiometrics}
                    trackColor={{ false: "#767577", true: "#2563EB" }}
                />
             </View>
             
             <View className="flex-row items-center justify-between bg-white p-4 rounded-b-2xl">
                <View className="flex-row items-center">
                    <View className="mr-4 w-8 items-center">
                        <Ionicons name="shield-checkmarker-outline" size={22} color="#4B5563" />
                    </View>
                    <View>
                        <Text className="text-base font-medium text-gray-900">2-Step Verification</Text>
                         <Text className="text-xs text-gray-500">Extra layer of security</Text>
                    </View>
                </View>
                <Switch 
                    value={twoFactor} 
                    onValueChange={setTwoFactor}
                    trackColor={{ false: "#767577", true: "#2563EB" }}
                />
             </View>
        </ListGroup>

        <ListGroup>
             <ListItem 
                icon="phone-portrait-outline" 
                title="Devices" 
                subtitle="2 active sessions"
                onPress={() => {}} 
            />
        </ListGroup>

      </ScrollView>
    </Screen>
  );
}
