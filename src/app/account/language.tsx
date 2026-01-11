import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { Screen } from '../../components/Screen';

export default function Language() {
  const router = useRouter();
  const [selected, setSelected] = useState('English (US)');

  const languages = ["English (US)", "English (UK)", "Español", "Français", "Deutsch", "Italiano", "Português"];

  return (
    <Screen className="bg-gray-50 pb-0">
      <View className="flex-row items-center mb-6 mt-2 relative">
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0 z-10 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
             <Text className="text-lg font-bold text-gray-900">Language</Text>
        </View>
        <View className="w-8" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="bg-white rounded-2xl shadow-sm shadow-black/5 overflow-hidden mb-6">
            {languages.map((lang, index) => (
                <TouchableOpacity 
                    key={lang}
                    onPress={() => setSelected(lang)}
                    className={twMerge(
                        "flex-row items-center justify-between p-4 bg-white",
                        index !== languages.length - 1 && "border-b border-gray-100"
                    )}
                >
                    <Text className="text-base text-gray-900">{lang}</Text>
                    {selected === lang && (
                        <Ionicons name="checkmark" size={24} color="#2563EB" />
                    )}
                </TouchableOpacity>
            ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
