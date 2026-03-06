import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../screens/Splash';
import Onboarding1 from '../screens/Onboarding1';
import Onboarding2 from '../screens/Onboarding2';
import Onboarding3 from '../screens/Onboarding3';
import Login from '../screens/Login';
import MainTabs from './MainTabs';
import AddDebt from '../screens/AddDebt';
import Notifications from '../screens/Notifications';
import QRCodeScanner from '../screens/QRCodeScanner';
import Payment from '../screens/Payment';
import Contacts from '../screens/Contacts';
import Settings from '../screens/Settings';
import KYC from '../screens/KYC';

export type RootStackParamList = {
    Splash: undefined;
    Onboarding1: undefined;
    Onboarding2: undefined;
    Onboarding3: undefined;
    Login: undefined;
    MainApp: undefined;
    AddDebt: undefined;
    Notifications: undefined;
    QRCodeScanner: undefined;
    Payment: undefined;
    Contacts: undefined;
    Settings: undefined;
    KYC: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="Onboarding1" component={Onboarding1} />
            <Stack.Screen name="Onboarding2" component={Onboarding2} />
            <Stack.Screen name="Onboarding3" component={Onboarding3} options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="Login" component={Login} options={{ animation: 'fade' }} />
            <Stack.Screen name="MainApp" component={MainTabs} options={{ animation: 'fade' }} />
            {/* New missing screens added to prototype stack */}
            <Stack.Screen name="Notifications" component={Notifications} />
            <Stack.Screen name="QRCodeScanner" component={QRCodeScanner} />
            <Stack.Screen name="Payment" component={Payment} />
            <Stack.Screen name="Contacts" component={Contacts} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="KYC" component={KYC} />
        </Stack.Navigator>
    );
}
