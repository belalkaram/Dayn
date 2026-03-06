import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';

type RootStackParamList = {
    AddDebt: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AddDebt() {
    const navigation = useNavigation<NavigationProp>();
    const [debtType, setDebtType] = useState<'lent' | 'borrowed'>('lent');
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);

    const handleSave = () => {
        setIsSuccessModalVisible(true);
    };

    const handleCloseSuccess = () => {
        setIsSuccessModalVisible(false);
        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>إضافة دَين جديد</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Debt Type Selector */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>نوع العملية</Text>
                    <View style={styles.typeSelector}>
                        <TouchableOpacity
                            style={[styles.typeBtn, debtType === 'lent' && styles.typeBtnActive]}
                            onPress={() => setDebtType('lent')}
                            activeOpacity={0.8}
                        >
                            <MaterialIcons name="call-made" size={20} color={debtType === 'lent' ? colors.primary : colors.slate500} />
                            <Text style={[styles.typeBtnText, debtType === 'lent' ? styles.typeBtnTextActive : {}]}>سلفته (لِـه)</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.typeBtn, debtType === 'borrowed' && styles.typeBtnActive]}
                            onPress={() => setDebtType('borrowed')}
                            activeOpacity={0.8}
                        >
                            <MaterialIcons name="call-received" size={20} color={debtType === 'borrowed' ? colors.primary : colors.slate500} />
                            <Text style={[styles.typeBtnText, debtType === 'borrowed' ? styles.typeBtnTextActive : {}]}>استلفت (عـليّ)</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Amount Input */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>المبلغ (جنيه مصري)</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.amountInput}
                            placeholder="0.00"
                            placeholderTextColor={colors.slate400}
                            keyboardType="decimal-pad"
                        />
                        <Text style={styles.currencyLabel}>EGP</Text>
                    </View>
                </View>

                {/* Friend Selection */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>اختر الصديق</Text>

                    <View style={[styles.inputWrapper, { height: 48, marginBottom: 16 }]}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="ابحث بالاسم أو الرقم..."
                            placeholderTextColor={colors.slate400}
                        />
                        <MaterialIcons name="search" size={20} color={colors.slate400} />
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.friendsList}>
                        <View style={styles.friendItem}>
                            <TouchableOpacity style={styles.addFriendBtn}>
                                <MaterialIcons name="add" size={24} color={colors.primary} />
                            </TouchableOpacity>
                            <Text style={styles.friendName}>جديد</Text>
                        </View>

                        <View style={styles.friendItem}>
                            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFf9Io-tpo3jHnvnb9GzSi5SOz-DPOsAb9FqvI1dvFssHEQwyvywL9K6LQnvEgZsd2eMELDBhuEfDg5mGpScpjphx6WJtjQ5QfNtDj1eWVMBzqI2IuDzF3FwzVNw9Oxnxcl48lsboh_9wpGtg6ennZsvhJKfmnTVYX8cPph9Zy6WyTMMf58F2Rx1iQr2yab3qmwUMUfMfGJaTcAOvHRL-puntyVnUw0OMGpz0dw9uu2B1GUscdeR6QM53uFz5hidQKSrn-KnGpcrwX' }} style={[styles.friendAvatar, styles.friendSelected]} />
                            <Text style={styles.friendName}>أحمد</Text>
                        </View>

                        <View style={styles.friendItem}>
                            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-s3cTG4g-KSWr4VdG6I_AvduZ1onROEsInhJkUFBW_diYOYJTlbG4dUkOLFfFcO8NJXFv5QTGmsn-ebnc1HskzV7xvXLidR8OUhrwJ2MW0nK7pF0zUmKe1a7WPRRIZb3h_ShfUx0mWxVnRi6sfoRDr5SsNsZrkIllbmuhHPaLxcB5nXOH_fPAonShg_M0bBNQpwmN9z-TlPCUkYPRvheXaX6Mb1MQ1yvpZXNgl53_n_MJtrRjN4cEgmDbLu30Z6f7rezwvMItJTvW' }} style={styles.friendAvatar} />
                            <Text style={styles.friendName}>سارة</Text>
                        </View>

                        <View style={styles.friendItem}>
                            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj-O7pP9hPBUmV3W91usPiX4eYw7Uqn0FWG1XqXGtzVqkfFrKHZzn8JHpNZQS_4gsM2MkZa3EVmbTS55CBytQMB3RegYpVpqSEWO4y7kRhjVDKvJvg68NmlNe9jPMKIMW7MWGNOJY8KhngaLSy2E0axCvwVHsn2xWmEO2uBkWboi0AWqzbaQtFyNMq3SPQOrQMdGcMNp4jrDKb0Na08NAAjWrVYhSbupKHi-Q1r5FL1ogjCS9ZtNoABLevqnwaLYu9-c5Nvt7ezDaA' }} style={styles.friendAvatar} />
                            <Text style={styles.friendName}>مصطفى</Text>
                        </View>

                        <View style={styles.friendItem}>
                            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt4synqwP98D4tzMms_NnfTHhLMzin7szBs4w6mOxqV7kXX_rdLAtsxq1qUzYbpOny8J2po5a_Qf7xh_m7JystMlBoCA9B9o3dd-7qfvljZttUaayKPIMCK9-B8Ng05jYEPb8NDefkh5bGZ1H9QlT5fQQtatyFRTKJp-fSEjym8KG1XVMX5nGcX1M6LixRCgEW71BdFK4tIKAHg1sC3LsBax5LBRpZxuoYbHNeGVQntspam92g_ROPPBOP8SdJotcce9LMVN4gVbdF' }} style={styles.friendAvatar} />
                            <Text style={styles.friendName}>مريم</Text>
                        </View>
                    </ScrollView>
                </View>

                {/* Due Date & Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>تاريخ الاستحقاق (اختياري)</Text>
                    <View style={[styles.inputWrapper, { height: 48 }]}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="dd/mm/yyyy"
                            placeholderTextColor={colors.slate400}
                        />
                        <MaterialIcons name="calendar-today" size={20} color={colors.slate400} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>ملاحظات</Text>
                    <View style={[styles.inputWrapper, { height: 100, alignItems: 'flex-start', paddingTop: 12 }]}>
                        <TextInput
                            style={[styles.searchInput, { textAlignVertical: 'top' }]}
                            placeholder="عشان إيه؟ (مثلاً: غدوة إمبارح)"
                            placeholderTextColor={colors.slate400}
                            multiline
                        />
                        <MaterialIcons name="edit-note" size={24} color={colors.slate400} />
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Action Button */}
            <View style={styles.bottomFooter}>
                <TouchableOpacity style={styles.addActionBtn} activeOpacity={0.8} onPress={handleSave}>
                    <MaterialIcons name="add-circle" size={24} color="#fff" />
                    <Text style={styles.addActionText}>إضافة دَين</Text>
                </TouchableOpacity>
            </View>

            {/* Success Modal */}
            <Modal visible={isSuccessModalVisible} animationType="fade" transparent={true}>
                <View style={styles.modalOverlay}>
                    <View style={styles.successModalContent}>
                        <MaterialIcons name="check-circle" size={64} color={colors.primary} />
                        <Text style={styles.successTitle}>تم إضافة الدين بنجاح!</Text>
                        <Text style={styles.successSubtitle}>تم تسجيل العملية وإرسال إشعار لصديقك.</Text>
                        <TouchableOpacity style={styles.successBtn} onPress={handleCloseSuccess}>
                            <Text style={styles.successBtnText}>العودة الرئيسية</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </KeyboardAvoidingView>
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
        backgroundColor: colors.slate50,
        borderBottomWidth: 1,
        borderBottomColor: colors.slate200,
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
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    section: {
        paddingVertical: 12,
    },
    sectionLabel: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate700,
        marginBottom: 12,
    },
    typeSelector: {
        flexDirection: 'row',
        backgroundColor: colors.slate100,
        padding: 4,
        borderRadius: layout.borderRadius.xl,
        gap: 8,
    },
    typeBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: layout.borderRadius.lg,
        gap: 8,
    },
    typeBtnActive: {
        backgroundColor: '#fff',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    typeBtnText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
    },
    typeBtnTextActive: {
        fontFamily: fonts.cairoBold,
        color: colors.primary,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.slate200,
        borderRadius: layout.borderRadius.xl,
        paddingHorizontal: 16,
        height: 64,
    },
    amountInput: {
        flex: 1,
        fontFamily: fonts.interBold,
        fontSize: 24,
        color: colors.slate900,
        paddingVertical: 0,
        textAlign: 'left', // Ensure placeholder aligns properly for numbers
    },
    currencyLabel: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
        color: colors.primary,
    },
    searchInput: {
        flex: 1,
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate900,
        top: Platform.OS === 'ios' ? 2 : 0, // tiny adjustment for cairo font
    },
    friendsList: {
        gap: 16,
        paddingBottom: 8,
    },
    friendItem: {
        alignItems: 'center',
        gap: 4,
    },
    addFriendBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        borderWidth: 2,
        borderColor: 'rgba(14, 160, 62, 0.3)',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    friendAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    friendSelected: {
        borderColor: colors.primary,
    },
    friendName: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate700,
    },
    bottomFooter: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderTopWidth: 1,
        borderTopColor: colors.slate100,
    },
    addActionBtn: {
        flexDirection: 'row',
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: layout.borderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        elevation: 3,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    addActionText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    successModalContent: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        width: '100%',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
    },
    successTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
        color: colors.slate900,
        marginTop: 16,
        marginBottom: 8,
        textAlign: 'center',
    },
    successSubtitle: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
        textAlign: 'center',
        marginBottom: 24,
    },
    successBtn: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: layout.borderRadius.full,
        width: '100%',
        alignItems: 'center',
    },
    successBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#fff',
    },
});
