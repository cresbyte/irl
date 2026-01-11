import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Text } from '../../components/Text';

// Avatar gradient colors
const AVATAR_GRADIENTS = [
  { from: '#60A5FA', to: '#2563EB' }, // Blue
  { from: '#34D399', to: '#10B981' }, // Green
  { from: '#F472B6', to: '#EC4899' }, // Pink
  { from: '#FBBF24', to: '#F59E0B' }, // Amber
  { from: '#A78BFA', to: '#8B5CF6' }, // Purple
];

export default function Messages() {
  const router = useRouter();
  const [showContacts, setShowContacts] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Mock conversations with online status and gradient colors
  const conversations = [
    { 
      id: 1, 
      name: "Sarah Johnson", 
      lastMessage: "Are you going to the hiking one next week?", 
      time: "10:33 AM",
      unread: 0,
      isOnline: true,
      gradient: AVATAR_GRADIENTS[0]
    },
    { 
      id: 2, 
      name: "Mike Turner", 
      lastMessage: "Yeah, the coffee was great!", 
      time: "Yesterday",
      unread: 2,
      isOnline: true,
      gradient: AVATAR_GRADIENTS[1]
    },
    { 
      id: 3, 
      name: "Emma Davis", 
      lastMessage: "Thanks for coming to the event!", 
      time: "2 days ago",
      unread: 0,
      isOnline: false,
      gradient: AVATAR_GRADIENTS[2]
    },
  ];

  // Mock contacts (people you've met)
  const contacts = [
    { id: 4, name: "Alex Rivera", role: "Software Engineer", metAt: "Tech Talk", gradient: AVATAR_GRADIENTS[3] },
    { id: 5, name: "James Lee", role: "Designer", metAt: "Coffee Meetup", gradient: AVATAR_GRADIENTS[4] },
    { id: 6, name: "Maria Khan", role: "Product Manager", metAt: "Art Exhibit", gradient: AVATAR_GRADIENTS[0] },
  ];

  // Filter conversations based on search
  const filteredConversations = conversations.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Screen className="bg-background pb-0">
      {/* Header */}
      <View className="mb-4 mt-4 flex-row justify-between items-center">
        <Text variant="h1">Messages</Text>
        <TouchableOpacity 
          onPress={() => setShowContacts(true)}
          className="w-11 h-11 bg-primary rounded-full items-center justify-center shadow-md"
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="mb-6 bg-white rounded-2xl border border-gray-100 flex-row items-center px-4 py-3 shadow-sm">
        <Ionicons name="search-outline" size={20} color="#9CA3AF" />
        <TextInput
          placeholder="Search messages..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="flex-1 ml-3 text-base text-gray-900"
          placeholderTextColor="#9CA3AF"
        />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {filteredConversations.length > 0 ? (
          <View className="space-y-3">
            {filteredConversations.map((chat) => (
              <TouchableOpacity 
                key={chat.id} 
                onPress={() => router.push(`/chat/${chat.id}`)}
                className="bg-white p-4 rounded-2xl flex-row items-center border border-gray-50 shadow-sm active:scale-[0.98]"
                style={{ transform: [{ scale: 1 }] }}
              >
                {/* Avatar with Gradient */}
                <View className="mr-4 relative">
                  <View 
                    className="w-16 h-16 rounded-full items-center justify-center"
                    style={{ 
                      backgroundColor: chat.gradient.from,
                      shadowColor: chat.gradient.to,
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 4,
                      elevation: 3
                    }}
                  >
                    <Text className="text-white font-bold text-xl">
                      {chat.name.split(' ').map(n => n.charAt(0)).join('')}
                    </Text>
                  </View>
                  
                  {/* Online Status Indicator */}
                  {chat.isOnline && (
                    <View className="absolute bottom-0 right-0 w-4 h-4 bg-status-success rounded-full border-2 border-white" />
                  )}
                  
                  {/* Unread Badge */}
                  {chat.unread > 0 && (
                    <View className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full items-center justify-center border-2 border-white">
                      <Text className="text-white text-xs font-bold">{chat.unread}</Text>
                    </View>
                  )}
                </View>

                {/* Message Info */}
                <View className="flex-1">
                  <View className="flex-row justify-between items-center mb-1.5">
                    <Text variant="h3" className="text-base font-semibold text-gray-900">
                      {chat.name}
                    </Text>
                    <Text variant="caption" className="text-xs text-gray-400">
                      {chat.time}
                    </Text>
                  </View>
                  <Text 
                    numberOfLines={1} 
                    variant="body" 
                    className={`text-sm ${chat.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}
                  >
                    {chat.lastMessage}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View className="flex-1 items-center justify-center mt-32 px-8">
            <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center mb-4">
              <Ionicons name="chatbubbles-outline" size={48} color="#9CA3AF" />
            </View>
            <Text variant="h3" className="text-center mb-2 text-gray-900">No messages yet</Text>
            <Text variant="body" className="text-center text-gray-500">
              {searchQuery ? 'No messages match your search' : 'Start a chat with someone you\'ve met!'}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* New Chat / Contacts Modal */}
      {showContacts && (
        <View className="absolute inset-x-0 bottom-0 top-0 z-50 justify-end bg-black/30">
          <TouchableOpacity 
            className="flex-1"
            onPress={() => setShowContacts(false)}
          />
          <View className="bg-white rounded-t-3xl p-6 h-[85%] shadow-2xl">
            <View className="flex-row items-center justify-between mb-6">
              <Text variant="h2" className="text-xl">New Message</Text>
              <TouchableOpacity 
                onPress={() => setShowContacts(false)} 
                className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
              >
                <Ionicons name="close" size={24} color="#1F2937" />
              </TouchableOpacity>
            </View>
            
            <Text variant="label" className="mb-4 text-gray-500 text-xs tracking-wide">PEOPLE YOU'VE MET</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {contacts.map((contact) => (
                <TouchableOpacity 
                  key={contact.id}
                  onPress={() => {
                    setShowContacts(false);
                    router.push(`/chat/${contact.id}`);
                  }}
                  className="flex-row items-center py-4 border-b border-gray-50"
                >
                  <View 
                    className="w-14 h-14 rounded-full items-center justify-center mr-4"
                    style={{ backgroundColor: contact.gradient.from }}
                  >
                    <Text className="text-white font-bold text-lg">
                      {contact.name.split(' ').map(n => n.charAt(0)).join('')}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text variant="h3" className="text-base text-gray-900 mb-0.5">
                      {contact.name}
                    </Text>
                    <Text variant="caption" className="text-sm text-gray-500">
                      {contact.role} • Met at {contact.metAt}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}
    </Screen>
  );
}
