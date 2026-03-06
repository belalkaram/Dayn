import React from 'react';
import Home from '../screens/Home';
import Debts from '../screens/Debts';
import Trust from '../screens/Trust';
import Profile from '../screens/Profile';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts } from '../theme/theme';
import { Text, View } from 'react-native';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }: { route: any }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopColor: 'rgba(14, 160, 62, 0.1)',
                    borderTopWidth: 1,
                    height: 70,
                    paddingBottom: 24,
                    paddingTop: 12,
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.slate400,
                tabBarLabelStyle: {
                    fontFamily: fonts.cairoBold,
                    fontSize: 10,
                    marginTop: 4,
                },
                tabBarIcon: ({ color, size }) => {
                    let iconName: any = 'home';
                    if (route.name === 'Home') iconName = 'home';
                    else if (route.name === 'Debts') iconName = 'receipt-long';
                    else if (route.name === 'Trust') iconName = 'verified-user';
                    else if (route.name === 'Profile') iconName = 'person';

                    return <MaterialIcons name={iconName} size={26} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={Home} options={{ title: 'الرئيسية' }} />
            <Tab.Screen
                name="Debts"
                component={Debts}
                options={{
                    title: 'الديون',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <MaterialIcons name="receipt-long" size={size} color={color} />
                    )
                }}
            />
            <Tab.Screen
                name="Trust"
                component={Trust}
                options={{
                    title: 'الثقة',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <MaterialIcons name="shield" size={size} color={color} />
                    )
                }}
            />
            <Tab.Screen
                name="Profile"
                component={Profile}
                options={{
                    title: 'حسابي',
                    tabBarIcon: ({ color, size }: { color: string, size: number }) => (
                        <MaterialIcons name="person" size={size} color={color} />
                    )
                }}
            />
        </Tab.Navigator>
    );
}
