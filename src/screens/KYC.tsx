import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function KYC() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="close" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>توثيق الهوية</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                <View style={styles.illustrationBox}>
                    <MaterialIcons name="security" size={64} color={colors.primary} />
                    <Text style={styles.title}>أمان حسابك يبدأ من هنا</Text>
                    <Text style={styles.subtitle}>لضمان أعلى معايير الأمان ورفع سقف التحويلات، نحتاج للتحقق من هويتك رسمياً.</Text>
                </View>

                <View style={styles.stepsContainer}>
                    <View style={styles.stepItem}>
                        <View style={styles.stepNumberBox}>
                            <Text style={styles.stepNumber}>١</Text>
                        </View>
                        <View style={styles.stepTextContent}>
                            <Text style={styles.stepTitle}>تصوير الهوية الوطنية</Text>
                            <Text style={styles.stepDesc}>التقط صورة واضحة لبطاقة هويتك الوطنية من الجهتين الأمامية والخلفية.</Text>
                        </View>
                    </View>

                    <View style={styles.stepItem}>
                        <View style={styles.stepNumberBox}>
                            <Text style={styles.stepNumber}>٢</Text>
                        </View>
                        <View style={styles.stepTextContent}>
                            <Text style={styles.stepTitle}>التقاط صورة شخصية (سيلفي)</Text>
                            <Text style={styles.stepDesc}>قم بالتقاط صورة لنفسك في إضاءة جيدة لمطابقتها مع صورة الهوية.</Text>
                        </View>
                    </View>

                    <View style={styles.stepItem}>
                        <View style={[styles.stepNumberBox, { backgroundColor: colors.slate100 }]}>
                            <Text style={styles.stepNumber}>٣</Text>
                        </View>
                        <View style={styles.stepTextContent}>
                            <Text style={styles.stepTitle}>مراجعة الطلب</Text>
                            <Text style={styles.stepDesc}>يستغرق الأمر بضع دقائق حتى يتم التحقق من بياناتك من قبل فريقنا.</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.privacyBox}>
                    <MaterialIcons name="lock" size={20} color={colors.slate500} />
                    <Text style={styles.privacyText}>يتم تشفير جميع بياناتك والمحافظة على خصوصيتها ولن يتم مشاركتها مع أي طرف ثالث.</Text>
                </View>

            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.verifyBtn} activeOpacity={0.8}>
                    <Text style={styles.verifyBtnText}>البدء الآن</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.slate100,
    },
    headerBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.slate50,
    },
    headerTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    scrollContent: {
        padding: 24,
    },
    illustrationBox: {
        alignItems: 'center',
        marginBottom: 40,
        paddingTop: 24,
    },
    title: {
        fontFamily: fonts.cairoBold,
        fontSize: 22,
        color: colors.slate900,
        marginTop: 24,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate600,
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 16,
    },
    stepsContainer: {
        gap: 24,
        marginBottom: 40,
    },
    stepItem: {
        flexDirection: 'row',
        gap: 16,
    },
    stepNumberBox: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepNumber: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.primary,
    },
    stepTextContent: {
        flex: 1,
    },
    stepTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
        marginBottom: 4,
    },
    stepDesc: {
        fontFamily: fonts.cairo,
        fontSize: 13,
        color: colors.slate500,
        lineHeight: 20,
    },
    privacyBox: {
        flexDirection: 'row',
        backgroundColor: colors.slate50,
        padding: 16,
        borderRadius: layout.borderRadius.lg,
        gap: 12,
    },
    privacyText: {
        flex: 1,
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate600,
        lineHeight: 20,
    },
    footer: {
        padding: 24,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: colors.slate100,
    },
    verifyBtn: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: layout.borderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifyBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
});
