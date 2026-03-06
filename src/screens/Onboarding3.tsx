import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';

type RootStackParamList = {
    Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Onboarding3() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.container}>
            {/* Top Navigation */}
            <View style={styles.topNav}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <MaterialIcons name="arrow-forward" size={24} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.headerText}>3 من 3</Text>
            </View>

            {/* Main Content */}
            <View style={styles.mainContent}>
                {/* Illustration Section */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.abstractGlowLarge} />
                    <View style={styles.abstractGlowSmall} />

                    <MaterialIcons name="security" size={120} color={colors.primary} />
                    <View style={styles.iconsRow}>
                        <MaterialIcons name="lock" size={32} color="rgba(14, 160, 62, 0.6)" />
                        <MaterialIcons name="shield" size={32} color="rgba(14, 160, 62, 0.6)" />
                        <MaterialIcons name="vpn-key" size={32} color="rgba(14, 160, 62, 0.6)" />
                    </View>
                </View>

                {/* Text Content */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>بياناتك في أمان</Text>
                    <Text style={styles.description}>
                        تطبيق دَين بيضمنلك خصوصية كاملة وتشفير لكل معاملاتك المالية مع أصدقائك.
                    </Text>
                </View>

                {/* Pagination */}
                <View style={styles.pagination}>
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={[styles.dot, styles.dotActive]} />
                </View>

                {/* Action Button */}
                <View style={styles.actionContainer}>
                    <TouchableOpacity
                        style={styles.startButton}
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <Text style={styles.startButtonText}>ابدأ الآن</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundLight,
    },
    topNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 60,
        paddingBottom: 16,
    },
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
    },
    headerText: {
        fontFamily: fonts.interMedium,
        fontSize: 16,
        color: colors.slate400,
        paddingRight: 16,
    },
    mainContent: {
        flex: 1,
        paddingHorizontal: 24,
    },
    illustrationContainer: {
        width: '100%',
        aspectRatio: 1,
        maxWidth: 320,
        alignSelf: 'center',
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        borderRadius: layout.borderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.2)',
        marginVertical: 40,
        position: 'relative',
        overflow: 'hidden',
    },
    abstractGlowLarge: {
        position: 'absolute',
        width: 192,
        height: 192,
        borderRadius: 96,
        backgroundColor: 'rgba(14, 160, 62, 0.2)',
        top: '20%',
    },
    abstractGlowSmall: {
        position: 'absolute',
        width: 128,
        height: 128,
        borderRadius: 64,
        backgroundColor: 'rgba(14, 160, 62, 0.3)',
        top: '10%',
    },
    iconsRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 16,
    },
    textContainer: {
        alignItems: 'center',
    },
    title: {
        fontFamily: fonts.cairoBold,
        fontSize: 32,
        color: colors.slate900,
        marginBottom: 16,
        textAlign: 'center',
    },
    description: {
        fontFamily: fonts.cairo,
        fontSize: 16,
        color: colors.slate600,
        textAlign: 'center',
        lineHeight: 28,
    },
    pagination: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
        gap: 8,
    },
    dot: {
        height: 8,
        width: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(14, 160, 62, 0.2)',
    },
    dotActive: {
        width: 32,
        backgroundColor: colors.primary,
    },
    actionContainer: {
        marginTop: 24,
        paddingBottom: 40,
    },
    startButton: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: layout.borderRadius.lg,
        elevation: 3,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    startButtonText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
});
