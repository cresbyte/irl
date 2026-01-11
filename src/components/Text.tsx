import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  className?: string;
  children: React.ReactNode;
}

export function Text({ 
  variant = 'body', 
  className, 
  style, 
  children, 
  ...props 
}: TextProps) {
  
  const variants = {
    h1: "text-3xl font-bold text-gray-900", // Poppins_700Bold
    h2: "text-2xl font-semibold text-gray-900", // Poppins_600SemiBold
    h3: "text-xl font-medium text-gray-900", // Poppins_500Medium
    body: "text-base font-sans text-gray-700", // Poppins_400Regular
    caption: "text-sm font-sans text-gray-500", // Poppins_400Regular
    label: "text-xs font-medium text-gray-500 uppercase", // Poppins_500Medium
  };

  return (
    <RNText
      className={twMerge(variants[variant], className)}
      style={style}
      {...props}
    >
      {children}
    </RNText>
  );
}
