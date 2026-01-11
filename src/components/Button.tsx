import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className,
  icon,
}: ButtonProps) {
  const baseStyles = "flex-row items-center justify-center rounded-full font-medium active:opacity-80";
  
  const variants = {
    primary: "bg-primary active:bg-opacity-90",
    secondary: "bg-white border border-gray-200 active:bg-gray-50",
    ghost: "bg-transparent active:bg-gray-100",
    outline: "bg-transparent border border-primary text-primary",
    danger: "bg-red-500 active:bg-red-600",
    accent: "bg-accent active:bg-opacity-90",
  };

  const textVariants = {
    primary: "text-white font-semibold",
    secondary: "text-gray-700 font-medium",
    ghost: "text-primary font-medium",
    outline: "text-primary font-semibold",
    danger: "text-white font-semibold",
    accent: "text-white font-semibold",
  };

  const sizes = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg font-semibold",
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading}
      className={twMerge(
        baseStyles,
        variants[variant],
        sizes[size],
        disabled && "opacity-50",
        className
      )}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'secondary' || variant === 'ghost' ? '#000' : '#fff'} />
      ) : (
        <>
          {icon && <View className="mr-2">{icon}</View>}
          <Text className={twMerge(textVariants[variant], textSizes[size], "text-center")}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
