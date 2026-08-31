import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WorkOrdersScreen from '../screens/jobs/WorkOrdersScreen';
import JobDetailScreen from '../screens/jobs/JobDetailScreen';
import PartsPickerScreen from '../screens/jobs/PartsPickerScreen';
import { COLORS } from '../utils/theme';

const Stack = createNativeStackNavigator();

export default function JobStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="WorkOrdersList" component={WorkOrdersScreen} />
      <Stack.Screen name="JobDetail" component={JobDetailScreen} />
      <Stack.Screen name="PartsPicker" component={PartsPickerScreen} />
    </Stack.Navigator>
  );
}
