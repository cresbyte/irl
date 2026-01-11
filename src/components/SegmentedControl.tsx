import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface SegmentedControlProps {
  values: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  className?: string;
  variant?: 'pill' | 'underline';
}

export function SegmentedControl({
  values,
  selectedIndex,
  onChange,
  className,
  variant = 'pill',
}: SegmentedControlProps) {
  if (variant === 'underline') {
    return (
      <View className={twMerge("flex-row border-b border-gray-100", className)}>
        {values.map((value, index) => {
          const isSelected = selectedIndex === index;
          return (
            <TouchableOpacity
              key={value}
              onPress={() => onChange(index)}
              className={twMerge(
                "flex-1 py-3 items-center justify-center border-b-2",
                isSelected ? "border-primary" : "border-transparent"
              )}
            >
              <Text
                className={twMerge(
                  "text-base",
                  isSelected ? "text-primary font-semibold" : "text-gray-500 font-medium"
                )}
                style={{ fontFamily: isSelected ? 'Poppins_600SemiBold' : 'Poppins_500Medium' }}
              >
                {value}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  return (
    <View className={twMerge("flex-row bg-gray-100 p-1 rounded-full", className)}>
      {values.map((value, index) => {
        const isSelected = selectedIndex === index;
        return (
          <TouchableOpacity
            key={value}
            onPress={() => onChange(index)}
            className={twMerge(
              "flex-1 py-2 items-center justify-center rounded-full",
              isSelected ? "bg-white shadow-sm" : "bg-transparent"
            )}
          >
            <Text
              className={twMerge(
                "font-medium bg-transparent",
                isSelected ? "text-gray-900 font-semibold" : "text-gray-500"
              )}
              style={{ fontFamily: isSelected ? 'Poppins_600SemiBold' : 'Poppins_500Medium' }}
            >
              {value}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
