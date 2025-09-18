import { Tabs } from 'expo-router';
import React from 'react';

import PText from '@/components/ui/poppins-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Analytics01Icon, Home09Icon, Settings01Icon, Wallet01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { View } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          // backgroundColor: 'white',
          shadowColor: 'transparent',
          paddingTop: 10,
          height: 86,
          borderWidth: 0,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel({ focused }) {
            return (
              <PText className='text-xs font-poppins-medium'>
                {focused ? "Home" : ""}
              </PText>
            );
          },
          tabBarIcon: ({ color }) => (
            <View className={`flex flex-col items-center gap-3 w-full`}>
              <HugeiconsIcon icon={Home09Icon} color={color} strokeWidth={1.8} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          tabBarLabel({ focused }) {
            return (
              <PText className='text-xs font-poppins-medium'>
                {focused ? "Wallet" : ""}
              </PText>
            );
          },
          tabBarIcon: ({ color }) => (
            <View className={`flex flex-col items-center gap-3 w-full`}>
              <HugeiconsIcon icon={Wallet01Icon} color={color} strokeWidth={1.8} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="statistics"
        options={{
          tabBarLabel({ focused }) {
            return (
              <PText className='text-xs font-poppins-medium'>
                {focused ? "Statistics" : ""}
              </PText>
            );
          },
          tabBarIcon: ({ color }) => (
            <View className={`flex flex-col items-center gap-3 w-full`}>
              <HugeiconsIcon icon={Analytics01Icon} color={color} strokeWidth={1.8} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarLabel({ focused }) {
            return (
              <PText className='text-xs font-poppins-medium'>
                {focused ? "Settings" : ""}
              </PText>
            );
          },
          tabBarIcon: ({ color }) => (
            <View className={`flex flex-col items-center gap-3 w-full`}>
              <HugeiconsIcon icon={Settings01Icon} color={color} strokeWidth={1.8} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
