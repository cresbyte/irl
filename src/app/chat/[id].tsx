import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';

export default function ChatScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [message, setMessage] = useState('');

  // Mock messages
  const messages = [
    { id: 1, text: "Hey! It was nice meeting you at the coffee event.", sender: 'me', time: '10:30 AM' },
    { id: 2, text: "Yeah you too! I loved that place.", sender: 'them', time: '10:32 AM' },
    { id: 3, text: "Are you going to the hiking one next week?", sender: 'me', time: '10:33 AM' },
  ];

  return (
    <Screen className="bg-background p-0 pb-0 flex-1">
      {/* Header - seamless with white background */}
      <View className="bg-white pt-12 pb-2 px-4 flex-row items-center z-10">
        <TouchableOpacity onPress={() => router.back()} className="mr-4 p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View className="w-10 h-10 bg-gray-100 rounded-full mr-3 items-center justify-center">
            <Ionicons name="person" size={20} color="#9CA3AF" />
        </View>
        <View className="flex-1">
            <Text variant="h3" className="text-lg">Sarah J.</Text>
            <Text variant="caption" className="text-primary">Online</Text>
        </View>
        <TouchableOpacity className="p-2">
            <Ionicons name="ellipsis-horizontal" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      {/* Context Banner - Subtle branding */}
      <View className="bg-blue-50/50 px-4 py-3 flex-row items-center justify-center border-b border-gray-50">
        <Ionicons name="location-outline" size={14} color="#2563EB" className="mr-1" />
        <Text variant="caption" className="text-primary font-medium">Met at Coffee Meetup</Text>
      </View>

      {/* Messages */}
      <ScrollView 
        className="flex-1 px-4" 
        contentContainerStyle={{ paddingBottom: 20, paddingTop: 10 }}
      >
        {messages.map((msg) => (
            <View 
                key={msg.id} 
                className={`mb-4 max-w-[80%] ${msg.sender === 'me' ? 'self-end' : 'self-start'}`}
            >
                <View 
                    className={`px-4 py-3 rounded-2xl ${
                        msg.sender === 'me' 
                        ? 'bg-primary rounded-tr-sm' 
                        : 'bg-gray-100 rounded-tl-sm'
                    }`}
                >
                    <Text 
                        variant="body" 
                        className={msg.sender === 'me' ? 'text-white' : 'text-gray-900'}
                    >
                        {msg.text}
                    </Text>
                </View>
                <Text variant="caption" className={`text-xs mt-1 text-gray-400 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                    {msg.time}
                </Text>
            </View>
        ))}
      </ScrollView>

      {/* Input Area - Visible above keyboard */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
        className="bg-white px-4 py-3 border-t border-gray-50"
      >
        <View className="flex-row items-center bg-gray-50 rounded-full px-4 border border-gray-100 min-h-[50px]">
            <TextInput 
                className="flex-1 font-sans text-base text-gray-900 py-3 leading-5"
                placeholder="Message..."
                placeholderTextColor="#9CA3AF"
                value={message}
                onChangeText={setMessage}
                multiline
            />
            <TouchableOpacity 
                disabled={!message.trim()}
                className={`ml-3 p-2 rounded-full ${message.trim() ? 'bg-primary' : 'bg-gray-200'}`}
            >
                <Ionicons name="arrow-up" size={20} color={message.trim() ? 'white' : '#9CA3AF'} />
            </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
