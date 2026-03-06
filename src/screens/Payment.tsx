import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Image } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function Payment() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>دفع إلكتروني</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Amount Summary */}
                <View style={styles.amountCard}>
                    <Text style={styles.amountLabel}>إجمالي المبلغ المطلوب</Text>
                    <Text style={styles.amountValue}>٥٠٠ <Text style={styles.currency}>ج.م</Text></Text>
                    <Text style={styles.recipientInfo}>سداد لـ <Text style={styles.recipientName}>أحمد محمد</Text></Text>
                </View>

                {/* Payment Methods */}
                <Text style={styles.sectionTitle}>اختر طريقة الدفع</Text>

                <View style={styles.methodsList}>
                    {/* Card Option */}
                    <TouchableOpacity style={[styles.methodCard, styles.methodSelected]} activeOpacity={0.8}>
                        <View style={styles.methodIconBox}>
                            <MaterialIcons name="credit-card" size={24} color={colors.primary} />
                        </View>
                        <View style={styles.methodTextContainer}>
                            <Text style={styles.methodName}>بطاقة بنكية</Text>
                            <Text style={styles.methodSubtext}>فيزا، ماستركارد، ميزة</Text>
                        </View>
                        <View style={styles.radioSelected}>
                            <View style={styles.radioInner} />
                        </View>
                    </TouchableOpacity>

                    {/* Wallet Option */}
                    <TouchableOpacity style={styles.methodCard} activeOpacity={0.8}>
                        <View style={[styles.methodIconBox, { backgroundColor: colors.slate100 }]}>
                            <MaterialIcons name="account-balance-wallet" size={24} color={colors.slate600} />
                        </View>
                        <View style={styles.methodTextContainer}>
                            <Text style={styles.methodName}>محفظة إلكترونية</Text>
                            <Text style={styles.methodSubtext}>فودافون كاش، أورانج كاش...</Text>
                        </View>
                        <View style={styles.radioUnselected} />
                    </TouchableOpacity>

                    {/* Apple Pay / Google Pay mock */}
                    <TouchableOpacity style={styles.methodCard} activeOpacity={0.8}>
                        <View style={[styles.methodIconBox, { backgroundColor: colors.slate100 }]}>
                            <FontAwesome5 name="apple-pay" size={24} color={colors.slate600} />
                        </View>
                        <View style={styles.methodTextContainer}>
                            <Text style={styles.methodName}>Apple Pay</Text>
                        </View>
                        <View style={styles.radioUnselected} />
                    </TouchableOpacity>
                </View>

                {/* Card Input Mock */}
                <View style={styles.cardForm}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>رقم البطاقة</Text>
                        <View style={styles.inputField}>
                            <MaterialIcons name="credit-card" size={20} color={colors.slate400} />
                            <Text style={styles.inputText}>**** **** **** 1234</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <Text style={styles.inputLabel}>تاريخ الانتهاء</Text>
                            <View style={styles.inputField}>
                                <Text style={styles.inputText}>MM/YY</Text>
                            </View>
                        </View>
                        <View style={[styles.inputGroup, { flex: 1 }]}>
                            <Text style={styles.inputLabel}>CVC</Text>
                            <View style={styles.inputField}>
                                <Text style={styles.inputText}>***</Text>
                            </View>
                        </View>
                    </View>
                </View>

            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View style={styles.secureBadge}>
                    <MaterialIcons name="lock" size={16} color={colors.slate500} />
                    <Text style={styles.secureText}>مدفوعات مؤمنة بتشفير 256-bit</Text>
                </View>
                <TouchableOpacity style={styles.payBtn} activeOpacity={0.8}>
                    <Text style={styles.payBtnText}>دفع ٥٠٠ ج.م الآن</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundLight,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: colors.slate200,
    },
    headerBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    scrollContent: {
        padding: 16,
    },
    amountCard: {
        backgroundColor: colors.primary,
        borderRadius: layout.borderRadius.xl,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
    },
    amountLabel: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 8,
    },
    amountValue: {
        fontFamily: fonts.interBold,
        fontSize: 40,
        color: '#fff',
        marginBottom: 8,
    },
    currency: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
    },
    recipientInfo: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
    },
    recipientName: {
        fontFamily: fonts.cairoBold,
    },
    sectionTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
        marginBottom: 12,
    },
    methodsList: {
        gap: 12,
        marginBottom: 24,
    },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: layout.borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.slate200,
        gap: 16,
    },
    methodSelected: {
        borderColor: colors.primary,
        backgroundColor: 'rgba(14, 160, 62, 0.02)',
    },
    methodIconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    methodTextContainer: {
        flex: 1,
    },
    methodName: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
    },
    methodSubtext: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate500,
        marginTop: 2,
    },
    radioUnselected: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.slate300,
    },
    radioSelected: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.primary,
    },
    cardForm: {
        gap: 16,
    },
    inputGroup: {
        gap: 8,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    inputLabel: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate700,
    },
    inputField: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        height: 56,
        borderRadius: layout.borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.slate200,
        paddingHorizontal: 16,
        gap: 12,
    },
    inputText: {
        fontFamily: fonts.interMedium,
        fontSize: 16,
        color: colors.slate400,
    },
    footer: {
        padding: 24,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: colors.slate100,
        gap: 16,
    },
    secureBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    secureText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate500,
    },
    payBtn: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: layout.borderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
    },
    payBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
});
