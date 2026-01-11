import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export function Input({
  label,
  error,
  containerClassName,
  className,
  ...props
}: InputProps) {
  return (
    <View className={twMerge("w-full mb-4", containerClassName)}>
      {label && (
        <Text className="text-sm font-medium text-gray-700 mb-1.5 ml-1">
          {label}
        </Text>
      )}
      <TextInput
        placeholderTextColor="#9CA3AF"
        className={twMerge(
          "w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-gray-900 text-base",
          "focus:border-blue-500 focus:bg-white",
          error && "border-red-500 bg-red-50",
          className
        )}
        {...props}
      />
      {error && (
        <Text className="text-red-500 text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
}
