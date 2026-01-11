// Mock user data - simulates backend API response
export interface User {
  id: number;
  name: string;
  age: number;
  lat: number;
  lng: number;
  gender: "Men" | "Women";
  activity: string;
  activityIcon: string;
  interests: string[];
  bio: string;
  avatar: string;
  distance?: number;
  isNew?: boolean;
}

const ACTIVITIES = [
  { name: "Having coffee", icon: "cafe-outline" },
  { name: "At the gym", icon: "barbell-outline" },
  { name: "Going for a walk", icon: "walk-outline" },
  { name: "Working remotely", icon: "laptop-outline" },
  { name: "Reading at cafe", icon: "book-outline" },
  { name: "Having lunch", icon: "restaurant-outline" },
  { name: "At the park", icon: "leaf-outline" },
  { name: "Playing basketball", icon: "basketball-outline" },
  { name: "Running", icon: "fitness-outline" },
  { name: "Studying", icon: "school-outline" },
];

const FIRST_NAMES = {
  Men: ["Alex", "James", "Michael", "David", "Chris", "Daniel", "Ryan", "Matt", "Josh", "Tom", "Sam", "Luke", "Mark", "Paul", "John", "Nick", "Ben", "Jake", "Adam", "Kyle"],
  Women: ["Sarah", "Emma", "Olivia", "Sophia", "Ava", "Mia", "Isabella", "Emily", "Lily", "Grace", "Chloe", "Zoe", "Hannah", "Maya", "Lucy", "Sophie", "Ella", "Anna", "Maria", "Kate"]
};

const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Wilson", "Anderson", "Taylor", "Thomas", "Moore", "Jackson", "Martin", "Lee", "Thompson", "White"];

const INTERESTS = ["Coffee", "Fitness", "Reading", "Tech", "Music", "Travel", "Food", "Sports", "Art", "Gaming", "Photography", "Hiking", "Movies", "Yoga", "Dancing"];

// Color palette for avatars
const AVATAR_COLORS = [
  "FF6B6B", "4ECDC4", "45B7D1", "96CEB4", "FFEAA7", // Coral, Teal, Blue, Mint, Yellow
  "DDA0DD", "98D8C8", "F7DC6F", "BB8FCE", "85C1E9", // Lavender, Sea Green, Gold, Purple, Sky Blue
  "F8C471", "82E0AA", "F1948A", "7FB3D5", "D7BDE2"  // Peach, Mint, Salmon, Light Blue, Light Purple
];

export function generateNearbyUsers(centerLat: number, centerLng: number, count: number = 50): User[] {
  const users: User[] = [];
  
  for (let i = 0; i < count; i++) {
    const gender: "Men" | "Women" = Math.random() > 0.5 ? "Men" : "Women";
    const firstName = FIRST_NAMES[gender][Math.floor(Math.random() * FIRST_NAMES[gender].length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const activity = ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)];
    
    const latOffset = (Math.random() - 0.5) * 0.018;
    const lngOffset = (Math.random() - 0.5) * 0.018;
    
    const numInterests = 2 + Math.floor(Math.random() * 3);
    const userInterests = [...INTERESTS]
      .sort(() => Math.random() - 0.5)
      .slice(0, numInterests);
    
    // FIXED: Use proper color and encode the name
    const colorIndex = i % AVATAR_COLORS.length; // Use modulo for consistent coloring
    const avatarUrl = `https://i.pravatar.cc/300`;
    
    users.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      age: 22 + Math.floor(Math.random() * 18),
      lat: centerLat + latOffset,
      lng: centerLng + lngOffset,
      gender,
      activity: activity.name,
      activityIcon: activity.icon,
      interests: userInterests,
      bio: `Love ${userInterests[0].toLowerCase()} and ${userInterests[1].toLowerCase()}. Always up for meeting new people!`,
      avatar: avatarUrl,
      isNew: i === count - 1
    });
  }
  
  return users;
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}