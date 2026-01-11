import React from 'react';
import { SafeAreaView, StatusBar, View, ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function Screen({ children, className, style, ...props }: ScreenProps) {
  return (
    <SafeAreaView
      className={twMerge("flex-1 bg-background pt-2", className)}
      style={[{paddingTop: StatusBar.currentHeight}, style]}
      {...props}
    >
      <View className="flex-1 px-4">
        {children}
      </View>
    </SafeAreaView>
  );
}
