import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { SegmentedControl } from './SegmentedControl';
import { Text } from './Text';

interface MapFilterProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: { gender: string; radius: number }) => void;
}

export function MapFilter({ visible, onClose, onApply }: MapFilterProps) {
  const [genderIndex, setGenderIndex] = useState(0);
  const [radiusIndex, setRadiusIndex] = useState(1); // Default to 5km

  const genders = ["Everyone", "Men", "Women"];
  const radiusOptions = [
    { label: "1 km", value: 1 },
    { label: "5 km", value: 5 },
    { label: "10 km", value: 10 },
    { label: "50 km", value: 50 },
  ];

  const handleApply = () => {
    onApply({
      gender: genders[genderIndex],
      radius: radiusOptions[radiusIndex].value,
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/40">
        <TouchableOpacity 
          className="flex-1" 
          activeOpacity={1}
          onPress={onClose}
        />
        <View className="bg-white rounded-t-3xl p-6 pb-10">
          <View className="flex-row items-center justify-between mb-6">
            <Text variant="h2">Filter Map</Text>
            <TouchableOpacity onPress={onClose} className="p-2 bg-gray-50 rounded-full">
              <Ionicons name="close" size={24} color="#1F2937" />
            </TouchableOpacity>
          </View>

          <View className="mb-6">
            <Text variant="h3" className="text-base mb-3">Show me</Text>
            <SegmentedControl
              values={genders}
              selectedIndex={genderIndex}
              onChange={setGenderIndex}
            />
          </View>

          <View className="mb-8">
            <Text variant="h3" className="text-base mb-3">Distance</Text>
            <View className="flex-row flex-wrap gap-2">
                {radiusOptions.map((opt, index) => (
                    <TouchableOpacity
                        key={opt.value}
                        onPress={() => setRadiusIndex(index)}
                        className={`px-4 py-2 rounded-full border ${
                            radiusIndex === index 
                            ? 'bg-primary border-primary' 
                            : 'bg-white border-gray-200'
                        }`}
                    >
                        <Text 
                            variant="body" 
                            className={radiusIndex === index ? 'text-white' : 'text-gray-700'}
                        >
                            {opt.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
          </View>

          <TouchableOpacity
            onPress={handleApply}
            className="bg-primary py-3 rounded-full items-center justify-center"
          >
            <Text className="text-white font-semibold text-base">Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
