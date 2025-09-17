import { Tabs } from 'expo-router';
import React from 'react';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Analytics01Icon, Invoice03Icon, PlusSignIcon, Settings01Icon, Wallet01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { View } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        // tabBarButton: HapticTab,
        tabBarShowLabel: false,
        tabBarStyle: {
          // backgroundColor: 'transparent',
          paddingTop: 10,
          height: 72,
          borderWidth: 0,
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{

          tabBarIcon: ({ color }) => <HugeiconsIcon icon={Invoice03Icon} color={color} strokeWidth={1.8} />,
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          tabBarIcon: ({ color }) => <HugeiconsIcon icon={Wallet01Icon} color={color} strokeWidth={1.8} />,
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          tabBarStyle: { display: 'none' },
          tabBarIcon: () => (
            <View style={{ borderRadius: 200 }} className={` ${colorScheme === 'dark' ? "bg-white" : "bg-black"} text-white p-3`}>
              <HugeiconsIcon icon={PlusSignIcon} color={"white"} strokeWidth={1.8} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="statistics"
        options={{
          tabBarIcon: ({ color }) => <HugeiconsIcon icon={Analytics01Icon} color={color} strokeWidth={1.8} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color }) => <HugeiconsIcon icon={Settings01Icon} color={color} strokeWidth={1.8} />,
        }}
      />
    </Tabs>
  );
}
