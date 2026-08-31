import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import JobStackNavigator from './JobStackNavigator';
import ScheduleScreen from '../screens/schedule/ScheduleScreen';
import TimesheetScreen from '../screens/timesheet/TimesheetScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { COLORS } from '../utils/theme';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 12);
  const tabHeight = 56 + bottomInset;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: tabHeight,
          paddingBottom: bottomInset,
          paddingTop: 8,
        },
        tabBarActiveTintColor: COLORS.cyan,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="JobsTab"
        component={JobStackNavigator}
        options={{
          tabBarLabel: 'Work Orders',
          tabBarIcon: ({ color, size }) => <Ionicons name="construct-outline" size={size || 20} color={color} />,
        }}
      />
      <Tab.Screen
        name="ScheduleTab"
        component={ScheduleScreen}
        options={{
          tabBarLabel: 'Schedule',
          tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size || 20} color={color} />,
        }}
      />
      <Tab.Screen
        name="TimesheetTab"
        component={TimesheetScreen}
        options={{
          tabBarLabel: 'Timesheets',
          tabBarIcon: ({ color, size }) => <Ionicons name="time-outline" size={size || 20} color={color} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size || 20} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
