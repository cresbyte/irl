import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface ListItemProps extends TouchableOpacityProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  showChevron?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  textColor?: string;
  iconColor?: string;
}

export function ListItem({
  icon,
  title,
  subtitle,
  showChevron = true,
  isFirst = false,
  isLast = false,
  textColor = "text-gray-900",
  iconColor = "#4B5563", // gray-600
  className,
  ...props
}: ListItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className={twMerge(
        "flex-row items-center bg-white p-4",
        isFirst && "rounded-t-2xl",
        isLast && "rounded-b-2xl",
        className
      )}
      {...props}
    >
      {icon && (
        <View className="mr-4 w-8 items-center">
          <Ionicons name={icon} size={22} color={iconColor} />
        </View>
      )}
      <View className="flex-1">
        <Text className={twMerge("text-base font-medium", textColor)}>{title}</Text>
        {subtitle && <Text className="text-sm text-gray-500 mt-0.5">{subtitle}</Text>}
      </View>
      {showChevron && (
        <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
      )}
    </TouchableOpacity>
  );
}

interface ListGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function ListGroup({ children, className }: ListGroupProps) {
    return (
        <View className={twMerge("mb-6 shadow-sm shadow-black/5 rounded-2xl", className)}>
            {React.Children.map(children, (child, index) => {
                if (!React.isValidElement(child)) return child;
                const totalChildren = React.Children.count(children);
                const isLast = index === totalChildren - 1;
                // @ts-ignore
                return React.cloneElement(child, {
                    // @ts-ignore
                    isFirst: index === 0,
                    // @ts-ignore
                    isLast: isLast,
                    // @ts-ignore
                    className: !isLast ? "border-b border-gray-100" : ""
                });
            })}
        </View>
    )
}
