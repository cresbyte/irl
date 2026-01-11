import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Modal,
    ScrollView,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT } from "react-native-maps";
import { Button } from "../../components/Button";
import { MapFilter } from "../../components/MapFilter";
import { Text } from "../../components/Text";
import {
    User,
    calculateDistance,
    generateNearbyUsers,
} from "../../data/mockUsers";

export default function Home() {
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [showFilter, setShowFilter] = useState(false);
  const [showList, setShowList] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [activeFilters, setActiveFilters] = useState({
    gender: "Everyone",
    radius: 2,
  });
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setLocationError("Location permission denied");
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;

        setUserLocation({ latitude, longitude });
        setUsers(generateNearbyUsers(latitude, longitude, 50));
      } catch (error) {
        console.error("Error getting location:", error);
        setLocationError("Could not get location");
      }
    })();
  }, []);

  const handleFilterApply = (filters: { gender: string; radius: number }) => {
    setActiveFilters(filters);
  };

  const displayedUsers = users
    .filter((user) => {
      if (!userLocation) return false;

      if (
        activeFilters.gender !== "Everyone" &&
        user.gender !== activeFilters.gender
      ) {
        return false;
      }

      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        user.lat,
        user.lng
      );

      user.distance = distance;
      return distance <= activeFilters.radius;
    })
    .sort((a, b) => (a.distance || 0) - (b.distance || 0));

  if (!userLocation && !locationError) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#2563EB" />
        <Text variant="body" className="mt-4 text-gray-500">
          Getting your location...
        </Text>
      </View>
    );
  }

  if (locationError) {
    return (
      <View className="flex-1 bg-white items-center justify-center px-8">
        <Ionicons name="location-outline" size={64} color="#9CA3AF" />
        <Text variant="h2" className="mt-4 text-center">
          Location Access Required
        </Text>
        <Text variant="body" className="mt-2 text-center text-gray-500">
          Please enable location permissions to see people nearby
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Header Controls */}
      <View className="absolute top-0 left-0 right-0 pt-12 pb-3 px-5 flex-row justify-between items-center z-10">
        <TouchableOpacity
          onPress={() => setShowList(!showList)}
          className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-md"
        >
          <Ionicons 
            name={(showList ? "map-outline" : "list-outline") as any} 
            size={24} 
            color="#2563EB" 
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setShowFilter(true)}
          className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-md"
        >
          <Ionicons name="options-outline" size={24} color="#2563EB" />
        </TouchableOpacity>
      </View>

      {/* Map View */}
      {!showList && (
        <View className="flex-1">
          <MapView
            provider={PROVIDER_DEFAULT}
            style={{ width: "100%", height: "100%" }}
            initialRegion={{
              latitude: userLocation!.latitude,
              longitude: userLocation!.longitude,
              latitudeDelta: 0.018,
              longitudeDelta: 0.018,
            }}
            showsUserLocation
            showsMyLocationButton={false}
            customMapStyle={[
              {
                featureType: "poi",
                elementType: "labels",
                stylers: [{ visibility: "off" }],
              },
            ]}
          >
            {displayedUsers.map((user) => (
              <Marker
                key={user.id}
                coordinate={{ latitude: user.lat, longitude: user.lng }}
                title={user.name}
                onPress={() => setSelectedUser(user)}
              >
                <View className="items-center">
                  <View
                    className={`w-10 h-10 rounded-full items-center justify-center shadow-sm ${
                      user.isNew
                        ? "bg-accent border-4 border-yellow-400"
                        : "bg-primary border-2 border-white"
                    }`}
                  >
                    <Text className="text-white font-bold text-sm">
                      {user.name.charAt(0)}
                    </Text>
                  </View>
                  <View className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-primary mt-[-1px]" />
                </View>
              </Marker>
            ))}
          </MapView>
        </View>
      )}

      {/* List View */}
      {showList && (
        <View className="flex-1 bg-background">
          <FlatList
            data={displayedUsers}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 80,
              paddingBottom: 100,
            }}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => setSelectedUser(item)}
                className="bg-white p-4 rounded-2xl mb-3 border border-gray-100 shadow-sm flex-row items-center"
              >
                <Image
                  source={{ uri: item.avatar }}
                  className="w-16 h-16 rounded-full mr-4"
                />
                <View className="flex-1">
                  <Text variant="h3" className="text-base text-gray-900 mb-0.5">
                    {item.name}, {item.age}
                  </Text>
                  <View className="flex-row items-center mb-1">
                    <Ionicons
                      name={item.activityIcon as any}
                      size={14}
                      color="#2563EB"
                    />
                    <Text variant="body" className="text-sm text-gray-600 ml-1">
                      {item.activity}
                    </Text>
                  </View>
                  <Text variant="caption" className="text-xs text-gray-400">
                    {item.distance?.toFixed(1)} km away
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* User Profile Modal */}
      <Modal
        visible={selectedUser !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedUser(null)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <TouchableOpacity
            className="flex-1"
            onPress={() => setSelectedUser(null)}
          />
          {selectedUser && (
            <View className="bg-white rounded-t-3xl p-6 pb-10 max-h-[85%]">
              <ScrollView showsVerticalScrollIndicator={false}>
                <View className="items-center mb-6">
                  <Image
                    source={{ uri: selectedUser.avatar }}
                    className="w-24 h-24 rounded-full mb-4 shadow-md"
                  />
                  <Text variant="h1" className="text-2xl text-gray-900 mb-1">
                    {selectedUser.name}, {selectedUser.age}
                  </Text>
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="location" size={16} color="#9CA3AF" />
                    <Text variant="body" className="text-gray-500 ml-1">
                      {selectedUser.distance?.toFixed(1)} km away
                    </Text>
                  </View>
                </View>

                <View className="bg-primary/5 p-4 rounded-2xl mb-6">
                  <View className="flex-row items-center">
                    <View className="w-12 h-12 bg-primary rounded-full items-center justify-center mr-3">
                      <Ionicons
                        name={selectedUser.activityIcon as any}
                        size={24}
                        color="white"
                      />
                    </View>
                    <View className="flex-1">
                      <Text
                        variant="caption"
                        className="text-xs text-gray-500 mb-0.5"
                      >
                        CURRENTLY
                      </Text>
                      <Text variant="h3" className="text-base text-gray-900">
                        {selectedUser.activity}
                      </Text>
                    </View>
                  </View>
                </View>

                <View className="mb-6">
                  <Text variant="h3" className="text-base text-gray-900 mb-2">
                    About
                  </Text>
                  <Text variant="body" className="text-gray-600 leading-6">
                    {selectedUser.bio}
                  </Text>
                </View>

                <View className="mb-6">
                  <Text variant="h3" className="text-base text-gray-900 mb-3">
                    Interests
                  </Text>
                  <View className="flex-row flex-wrap gap-2">
                    {selectedUser.interests.map((interest, index) => (
                      <View
                        key={index}
                        className="bg-primary/10 px-3 py-2 rounded-full"
                      >
                        <Text variant="label" className="text-primary text-sm">
                          {interest}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View className="space-y-3">
                  <Button
                    title={`Request to join ${selectedUser.name.split(" ")[0]}`}
                    onPress={() => {
                      setSelectedUser(null);
                    }}
                  />
                  <Button
                    title="Send Message"
                    variant="outline"
                    onPress={() => {
                      setSelectedUser(null);
                    }}
                  />
                </View>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>

      <MapFilter
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={handleFilterApply}
      />
    </View>
  );
}
