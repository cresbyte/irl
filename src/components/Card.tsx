import React from 'react';
import { View, ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface CardProps extends ViewProps {
  variant?: 'elevated' | 'flat' | 'outlined';
}

export function Card({
  children,
  className,
  variant = 'elevated',
  ...props
}: CardProps) {
  return (
    <View 
      className={twMerge(
        "bg-white rounded-2xl shadow-sm shadow-black/5",
        variant === 'outlined' && "border border-gray-100 shadow-none",
        variant === 'flat' && "bg-gray-50 shadow-none",
        className
      )}
 
      {...props}
    >
      {children}
    </View>
  );
}
