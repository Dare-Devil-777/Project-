import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import PrayerTimingScreen from './Screens/PrayerTimingScreen';
import ReportsScreen from './Screens/ReportsScreen';
import CalendarViewScreen from './Screens/CalendarViewScreen';
import DayPrayerViewScreen from './Screens/DayPrayerViewScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="Reports">
        <Tab.Screen name="Reports" component={ReportsScreen} options={{ title: 'Reports' }} />
        <Tab.Screen name="PrayerTiming" component={PrayerTimingScreen} options={{ title: 'Prayer Timings' }} />
        <Tab.Screen name="Calendar" component={CalendarViewScreen} options={{ title: 'Calendar' }} />
        <Tab.Screen name="DayPrayer" component={DayPrayerViewScreen} options={{ title: 'Day Prayer' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}