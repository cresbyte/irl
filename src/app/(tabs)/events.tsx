import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Screen } from '../../components/Screen';
import { SegmentedControl } from '../../components/SegmentedControl';
import { Text } from '../../components/Text';

// Category config with colors
const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  'Social': { bg: '#DBEAFE', text: '#2563EB' },
  'Sports': { bg: '#D1FAE5', text: '#10B981' },
  'Food': { bg: '#FEF3C7', text: '#F59E0B' },
  'Tech': { bg: '#E9D5FF', text: '#8B5CF6' },
  'Art': { bg: '#FECDD3', text: '#EC4899' },
};

export default function Events() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const upcomingEvents = [
    { 
      id: 1, 
      title: "Coffee Meetup", 
      location: "Downtown Cafe", 
      time: "10:00 AM", 
      date: "Tomorrow",
      day: "24",
      month: "OCT",
      participants: 8,
      category: "Social"
    },
    { 
      id: 2, 
      title: "Hiking Group", 
      location: "Blue Mountain", 
      time: "02:00 PM", 
      date: "Sat, Oct 24",
      day: "24",
      month: "OCT",
      participants: 12,
      category: "Sports"
    },
    { 
      id: 3, 
      title: "Tech Talk", 
      location: "Innovation Hub", 
      time: "06:30 PM", 
      date: "Tue, Oct 27",
      day: "27",
      month: "OCT",
      participants: 25,
      category: "Tech"
    },
  ];

  const pastEvents = [
    { id: 101, title: "Book Club", location: "Library", time: "Finished", date: "Yesterday", participants: 6, category: "Social" },
    { id: 102, title: "Morning Run", location: "City Park", time: "Finished", date: "Mon, Oct 19", participants: 9, category: "Sports" },
  ];

  // Helper to render participant avatars
  const renderParticipants = (count: number) => {
    const displayCount = Math.min(count, 3);
    const extras = count - displayCount;
    const gradients = ['#60A5FA', '#34D399', '#F472B6'];
    
    return (
      <View className="flex-row items-center">
        <View className="flex-row -space-x-2">
          {Array.from({ length: displayCount }).map((_, i) => (
            <View 
              key={i}
              className="w-7 h-7 rounded-full border-2 border-white items-center justify-center"
              style={{ backgroundColor: gradients[i % gradients.length] }}
            >
              <Ionicons name="person" size={12} color="white" />
            </View>
          ))}
        </View>
        {extras > 0 && (
          <Text variant="caption" className="ml-2 text-gray-500 text-xs">+{extras} more</Text>
        )}
      </View>
    );
  };

  return (
    <Screen className="bg-background pb-0">
      <View className="flex-row items-center justify-between mt-4 mb-2">
        <Text variant="h1">Events</Text>
        <TouchableOpacity 
          onPress={() => setShowInfoModal(true)}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100"
        >
          <Ionicons name="information-circle-outline" size={24} color="#2563EB" />
        </TouchableOpacity>
      </View>
      
      <View className="mb-6">
        <SegmentedControl 
          values={["Upcoming", "Past"]}
          selectedIndex={selectedIndex}
          onChange={setSelectedIndex}
          variant="underline"
        />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {selectedIndex === 0 ? (
          <>
            {/* Schedule New Card - Enhanced */}
            <Card className="p-5 mb-6 border-0 overflow-hidden" variant="flat">
              <View 
                className="absolute inset-0 opacity-10"
                style={{ 
                  backgroundColor: '#2563EB',
                }}
              />
              <View className="flex-row items-center relative">
                <View className="w-14 h-14 bg-primary rounded-2xl items-center justify-center mr-4 shadow-sm">
                  <Ionicons name="calendar-outline" size={28} color="#FFFFFF" />
                </View>
                <View className="flex-1">
                  <Text variant="h3" className="text-base text-gray-900 mb-0.5">Plan something new</Text>
                  <Text variant="body" className="text-sm text-gray-600">Schedule a future event</Text>
                </View>
                <Button 
                  title="Schedule" 
                  size="sm" 
                  variant="ghost"
                  onPress={() => router.push("/events/schedule")} 
                  className="px-4"
                />
              </View>
            </Card>

            <Text variant="h3" className="mb-5 px-1 text-gray-900">
              {upcomingEvents.length} upcoming events
            </Text>
            
            <View className="space-y-4 mb-8">
              {upcomingEvents.map((event) => {
                const categoryStyle = CATEGORY_COLORS[event.category] || CATEGORY_COLORS['Social'];
                
                return (
                  <TouchableOpacity 
                    key={event.id}
                    onPress={() => router.push(`/events/${event.id}`)}
                    activeOpacity={0.7}
                  >
                    <Card className="p-0 border border-gray-100 shadow-sm overflow-hidden mb-2">
                      <View className="flex-row">
                        {/* Calendar Badge */}
                        <View className="w-20 bg-primary items-center justify-center py-4">
                          <Text className="text-white text-2xl font-bold">{event.day}</Text>
                          <Text className="text-white/90 text-xs font-semibold tracking-wider">{event.month}</Text>
                        </View>
                        
                        {/* Event Details */}
                        <View className="flex-1 p-4">
                          <View className="flex-row items-start justify-between mb-2">
                            <View className="flex-1">
                              <Text variant="h3" className="text-base text-gray-900 mb-1">{event.title}</Text>
                              <View className="flex-row items-center mb-2">
                                <Ionicons name="location-outline" size={14} color="#9CA3AF" />
                                <Text variant="body" className="text-sm text-gray-500 ml-1">{event.location}</Text>
                              </View>
                            </View>
                            
                            {/* Category Tag */}
                            <View 
                              className="px-2.5 py-1 rounded-full"
                              style={{ backgroundColor: categoryStyle.bg }}
                            >
                              <Text className="text-xs font-medium" style={{ color: categoryStyle.text }}>
                                {event.category}
                              </Text>
                            </View>
                          </View>
                          
                          <View className="flex-row items-center justify-between pt-2 border-t border-gray-100">
                            <View className="flex-row items-center">
                              <Ionicons name="time-outline" size={14} color="#2563EB" />
                              <Text variant="label" className="text-primary text-xs ml-1.5">{event.time}</Text>
                            </View>
                            {renderParticipants(event.participants)}
                          </View>
                        </View>
                      </View>
                    </Card>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        ) : (
          <>
            <Text variant="h3" className="mb-5 px-1 text-gray-900">Past Activity</Text>
            <View className="space-y-4 mb-8">
              {pastEvents.map((event) => {
                const categoryStyle = CATEGORY_COLORS[event.category] || CATEGORY_COLORS['Social'];
                
                return (
                  <Card key={event.id} className="p-0 opacity-90 border border-gray-100 overflow-hidden">
                    <View className="p-5">
                      <View className="flex-row items-center mb-4">
                        <View className="w-14 h-14 bg-gray-100 rounded-2xl items-center justify-center mr-4">
                          <Ionicons name="checkmark-circle" size={28} color="#10B981" />
                        </View>
                        <View className="flex-1">
                          <Text variant="h3" className="text-base text-gray-900 mb-1">{event.title}</Text>
                          <View className="flex-row items-center mb-1">
                            <Ionicons name="location-outline" size={14} color="#9CA3AF" />
                            <Text variant="body" className="text-sm text-gray-500 ml-1">{event.location}</Text>
                          </View>
                          <Text variant="caption" className="text-xs text-gray-400">{event.date}</Text>
                        </View>
                        
                        {/* Category Tag */}
                        <View 
                          className="px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: categoryStyle.bg, opacity: 0.7 }}
                        >
                          <Text className="text-xs font-medium" style={{ color: categoryStyle.text }}>
                            {event.category}
                          </Text>
                        </View>
                      </View>
                      
                      <View className="flex-row items-center justify-between pt-3 border-t border-gray-100">
                        {renderParticipants(event.participants)}
                        <Button 
                          title="View Connections" 
                          variant="outline" 
                          size="sm"
                          onPress={() => router.push(`/events/${event.id}/connections`)}
                          className="border-primary/30"
                        />
                      </View>
                    </View>
                  </Card>
                );
              })}
            </View>
          </>
        )}
      </ScrollView>

      {/* Info Modal Overlay */}
      {showInfoModal && (
        <View className="absolute inset-0 z-50 justify-end bg-black/40">
          <TouchableOpacity 
            className="flex-1"
            onPress={() => setShowInfoModal(false)}
          />
          <View className="bg-white rounded-t-3xl p-6 pb-10">
            <View className="flex-row items-center justify-between mb-4">
              <Text variant="h2">About Events</Text>
              <TouchableOpacity 
                onPress={() => setShowInfoModal(false)} 
                className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
              >
                <Ionicons name="close" size={20} color="black" />
              </TouchableOpacity>
            </View>
            <Text variant="body" className="text-gray-600 leading-6 mb-4">
              Events in IRL Connect are casual, low-pressure gatherings designed to help you meet people in the real world.
            </Text>
            <View className="flex-row items-center mb-4">
              <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-3">
                <Ionicons name="people" size={20} color="#2563EB" />
              </View>
              <Text variant="body" className="flex-1 font-medium">Open to anyone nearby</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-full bg-status-success/10 items-center justify-center mr-3">
                <Ionicons name="happy" size={20} color="#10B981" />
              </View>
              <Text variant="body" className="flex-1 font-medium">No expectations, just presence</Text>
            </View>
          </View>
        </View>
      )}
    </Screen>
  );
}
