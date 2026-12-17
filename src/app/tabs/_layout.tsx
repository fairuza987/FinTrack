
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import type { ColorValue } from 'react-native';

type IconProps = {
  color: ColorValue;
  size: number;
  focused: boolean;
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4ADE80',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#1E293B',
          borderTopColor: '#334155',
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
                name="home-outline"
                color={focused ? '#4ADE80' : '#64748B'}
                size={size}
            />
            ),
        }}
      />

      
      <Tabs.Screen
        name="transactions"
        options={{
            title: 'Transactions',    
            tabBarIcon: ({ focused, size }) => (
            <Ionicons
                name="receipt-outline"
                color={focused ? '#4ADE80' : '#64748B'}
                size={size}
            />
            ),
        }}
        />


      <Tabs.Screen
        name="statistics"
        options={{
          title: 'Statistics',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
                name="stats-chart-outline"
                color={focused ? '#4ADE80' : '#64748B'}
                size={size}
            />
            ),
        }}
      />

      <Tabs.Screen
        name="budget"
        options={{
          title: 'Budget',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
                name="wallet-outline"
                color={focused ? '#4ADE80' : '#64748B'}
                size={size}
            />
            ),
        }}
      />
    </Tabs>
  );
}
