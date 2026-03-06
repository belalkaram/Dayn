import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';

type RootStackParamList = {
    Onboarding3: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Onboarding2() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.container}>
            {/* Top Navigation */}
            <View style={styles.topNav}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>داين</Text>
                <View style={{ width: 48 }} /> {/* Spacer */}
            </View>

            <View style={styles.mainContent}>
                {/* Illustration Section */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.gaugeOuter} />
                    <View style={styles.gaugeInner} />

                    <View style={styles.centerScoreCircle}>
                        <MaterialIcons name="security" size={48} color={colors.primary} style={{ marginBottom: 8 }} />
                        <Text style={styles.scoreNumber}>850</Text>
                        <Text style={styles.scoreLabel}>مؤشر الثقة</Text>
                    </View>

                    <View style={styles.floatingBadge}>
                        <MaterialIcons name="trending-up" size={16} color={colors.primary} />
                        <Text style={styles.floatingBadgeText}>+25 نقطة</Text>
                    </View>
                </View>

                {/* Text Content */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>ابني ثقتك المالية</Text>
                    <Text style={styles.description}>
                        التزامك بالسداد بيزود مؤشر الثقة بتاعك، وده هيفتحلك مميزات تانية قدام.
                    </Text>
                </View>

                {/* Pagination */}
                <View style={styles.pagination}>
                    <View style={styles.dot} />
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.nextButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Onboarding3')}
                >
                    <Text style={styles.nextButtonText}>التالي</Text>
                </TouchableOpacity>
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
        backgroundColor: 'transparent',
    },
    headerTitle: {
        fontFamily: fonts.interBold,
        fontSize: 18,
        color: colors.slate900,
        textAlign: 'center',
        flex: 1,
    },
    mainContent: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    illustrationContainer: {
        width: 280,
        height: 280,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 40,
        position: 'relative',
    },
    gaugeOuter: {
        position: 'absolute',
        top: 0, bottom: 0, left: 0, right: 0,
        borderRadius: 140,
        borderWidth: 12,
        borderColor: 'rgba(14, 160, 62, 0.1)',
    },
    gaugeInner: {
        position: 'absolute',
        top: 0, bottom: 0, left: 0, right: 0,
        borderRadius: 140,
        borderWidth: 12,
        borderColor: colors.primary,
        borderTopColor: 'transparent',
        borderLeftColor: 'transparent',
        transform: [{ rotate: '45deg' }],
    },
    centerScoreCircle: {
        width: 192,
        height: 192,
        borderRadius: 96,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.05)',
    },
    scoreNumber: {
        fontFamily: fonts.interBold,
        fontSize: 36,
        color: colors.primary,
    },
    scoreLabel: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
    },
    floatingBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: layout.borderRadius.default,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        gap: 8,
    },
    floatingBadgeText: {
        fontFamily: fonts.interBold,
        fontSize: 12,
        color: colors.slate700,
    },
    textContainer: {
        alignItems: 'center',
        maxWidth: 320,
    },
    title: {
        fontFamily: fonts.cairoBold,
        fontSize: 28,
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
        width: 24,
        backgroundColor: colors.primary,
    },
    footer: {
        padding: 24,
        paddingBottom: 40,
    },
    nextButton: {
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
    nextButtonText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
});
