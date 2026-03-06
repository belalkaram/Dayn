import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width, height } = Dimensions.get('window');

type RootStackParamList = {
    Splash: undefined;
    Onboarding1: undefined;
};

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

const Splash = () => {
    const navigation = useNavigation<SplashScreenNavigationProp>();
    const progressAnim = new Animated.Value(0);

    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: 100,
            duration: 2000,
            useNativeDriver: false,
        }).start(() => {
            navigation.replace('Onboarding1');
        });
    }, [navigation, progressAnim]);

    const progressBg = progressAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            {/* Decorative background Elements */}
            <View style={[styles.decorativeCircle, styles.circleTopRight]} />
            <View style={[styles.decorativeCircle, styles.circleBottomLeft]} />

            <View style={styles.contentContainer}>
                {/* Logo Section */}
                <View style={styles.logoContainer}>
                    <View style={styles.logoGlow} />
                    <View style={styles.logoBox}>
                        <MaterialIcons name="handshake" size={72} color={colors.primary} />
                    </View>
                </View>

                {/* Text Content */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>دَين</Text>
                    <Text style={styles.subtitle}>ثقتك في التزامك</Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>Fintech Solutions</Text>
                    </View>
                </View>

                {/* Loading Indicator */}
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>جاري التحميل...</Text>
                    <View style={styles.progressBarBg}>
                        <Animated.View style={[styles.progressBarFill, { width: progressBg }]} />
                    </View>
                </View>
            </View>

            {/* Bottom Branding */}
            <View style={styles.bottomBranding}>
                <Text style={styles.secureText}>SECURE & TRUSTED</Text>
                <View style={styles.brandSubtitle}>
                    <MaterialIcons name="lock-outline" size={12} color="rgba(255,255,255,0.6)" />
                    <Text style={styles.brandSubtitleText}>نظام محمي بالكامل</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    decorativeCircle: {
        position: 'absolute',
        borderRadius: 9999,
    },
    circleTopRight: {
        top: -height * 0.1,
        right: -width * 0.1,
        width: 256,
        height: 256,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    circleBottomLeft: {
        bottom: -height * 0.05,
        left: -width * 0.05,
        width: 320,
        height: 320,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    contentContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    logoContainer: {
        position: 'relative',
        marginBottom: 32,
    },
    logoGlow: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 24,
        transform: [{ scale: 1.1 }],
    },
    logoBox: {
        width: 128,
        height: 128,
        backgroundColor: '#fff',
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    textContainer: {
        alignItems: 'center',
        gap: 12,
    },
    title: {
        color: '#fff',
        fontSize: 48,
        fontFamily: fonts.cairoBold,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 20,
        fontFamily: fonts.cairoMedium,
        marginBottom: 8,
    },
    badge: {
        paddingHorizontal: 16,
        paddingVertical: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 9999,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    badgeText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontFamily: fonts.inter,
    },
    loadingContainer: {
        width: 192,
        marginTop: 48,
        alignItems: 'center',
    },
    loadingText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        fontFamily: fonts.cairoMedium,
        marginBottom: 12,
    },
    progressBarBg: {
        height: 6,
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 9999,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: 9999,
    },
    bottomBranding: {
        position: 'absolute',
        bottom: 40,
        alignItems: 'center',
    },
    secureText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        letterSpacing: 2,
        fontFamily: fonts.interSemiBold,
        marginBottom: 4,
    },
    brandSubtitle: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    brandSubtitleText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
        fontFamily: fonts.cairo,
    },
});

export default Splash;
