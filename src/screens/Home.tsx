import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';
import { RootStackParamList } from '../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Home() {
    const navigation = useNavigation<NavigationProp>();
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <Image
                        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbsdN_HPmwT4jzYLFwPuC7T3qozTO9lMF6qpJKDwz4cCXu_kU06FnHk-Ttp6kdCz8bjbrygnGq2YQ2vOO4ZOnnqvPhekVmNEfu_SY4hzD4mIm2QvYNjTy6qPxb0Ltb165w-5TOdVcoEcU1CsSmE_2mh4TY306UfnSzri7qA_T2Am7BDvqMrPGLqZZxLzwwD-mlbCqIzgxoT5cBbTPALWjnJXCZzLIjkAAM_a58VvpP-LYtG6jvt90OnEsrcEyKUZAHB_tnlC6Xqzg1' }}
                        style={styles.profilePic}
                    />
                    <View>
                        <Text style={styles.welcomeSubtitle}>أهلاً بك</Text>
                        <Text style={styles.welcomeTitle}>أهلاً يا محمد</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.notificationBtn} onPress={() => navigation.navigate('Notifications')}>
                    <MaterialIcons name="notifications" size={20} color={colors.slate700} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Trust Score Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <View>
                            <Text style={styles.cardTitle}>مؤشر الثقة بتاعك</Text>
                            <Text style={styles.cardSubtitle}>ثقتك هي رأس مالك</Text>
                        </View>
                        <TouchableOpacity style={styles.cardAction}>
                            <Text style={styles.cardActionText}>التفاصيل</Text>
                            <MaterialIcons name="chevron-left" size={16} color={colors.primary} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.gaugeContainer}>
                        <View style={styles.gaugeOuter}>
                            {/* Note: React Native needs SVG for perfect conic gradients, here we mock the gauge border */}
                            <View style={styles.gaugeMock} />
                            <View style={styles.gaugeInner}>
                                <Text style={styles.scoreNumber}>850</Text>
                                <Text style={styles.scoreText}>ممتاز</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Financial Summary */}
                <View style={styles.financialSummary}>
                    <View style={styles.financialBox}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(14, 160, 62, 0.1)' }]}>
                            <MaterialIcons name="trending-up" size={20} color={colors.primary} />
                        </View>
                        <Text style={styles.financialLabel}>ليّ فلوس</Text>
                        <Text style={[styles.financialValue, { color: colors.primary }]}>1,500 ج.م</Text>
                    </View>

                    <View style={styles.financialBox}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(37, 99, 235, 0.1)' }]}>
                            <MaterialIcons name="trending-down" size={20} color={colors.blue600} />
                        </View>
                        <Text style={styles.financialLabel}>عليّ فلوس</Text>
                        <Text style={[styles.financialValue, { color: colors.blue600 }]}>400 ج.م</Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>الوصول السريع</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActions}>
                        <View style={styles.actionItem}>
                            <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]} onPress={() => navigation.navigate('AddDebt')}>
                                <MaterialIcons name="add-card" size={24} color="#fff" />
                            </TouchableOpacity>
                            <Text style={styles.actionText}>إضافة دَين</Text>
                        </View>
                        <View style={styles.actionItem}>
                            <TouchableOpacity style={styles.actionBtnSecondary} onPress={() => navigation.navigate('Payment')}>
                                <MaterialIcons name="request-quote" size={24} color={colors.primary} />
                            </TouchableOpacity>
                            <Text style={styles.actionText}>طلب فلوس</Text>
                        </View>
                        <View style={styles.actionItem}>
                            <TouchableOpacity style={styles.actionBtnSecondary} onPress={() => navigation.navigate('QRCodeScanner')}>
                                <MaterialIcons name="qr-code-scanner" size={24} color={colors.primary} />
                            </TouchableOpacity>
                            <Text style={styles.actionText}>مسح QR</Text>
                        </View>
                        <View style={styles.actionItem}>
                            <TouchableOpacity style={styles.actionBtnSecondary} onPress={() => navigation.navigate('Contacts')}>
                                <MaterialIcons name="person-add" size={24} color={colors.primary} />
                            </TouchableOpacity>
                            <Text style={styles.actionText}>دعوة صديق</Text>
                        </View>
                    </ScrollView>
                </View>

                {/* Recent Activity */}
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>آخر المعاملات</Text>
                        <TouchableOpacity>
                            <Text style={styles.cardActionText}>الكل</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.transactionList}>
                        <View style={styles.transactionItem}>
                            <View style={styles.transactionLeft}>
                                <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkMtILUwePBdmAgbsFdoWbctTlmoT_sGCM_W9Mvwhjfnc9Q6B5g_H4jIW6A_WXlKw1BN0UG7gowVJl7ni2tVOsqspQ3rkuC6Ueu0mubrPLYxipmTVZvZQm8oSJ0f7LGwbcV4409AalyKBoR679H0BPpEKBqc7N_LGBGaZGXjG63e9lQAtcYdT-iOD_tG7xmP0ILho5V0z_7D9sJjs8PMg8HQq8kKx3v-pATGmRoB-j7iYAB6-XNPFdC8Fm3YA4vB8FCeKSNbLzIFPu' }} style={styles.transactionAvatar} />
                                <View>
                                    <Text style={styles.transactionName}>أحمد علي</Text>
                                    <View style={styles.transactionType}>
                                        <MaterialIcons name="arrow-outward" size={12} color={colors.primary} />
                                        <Text style={styles.transactionTypeText}>سلفته فلوس</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.transactionRight}>
                                <Text style={[styles.transactionAmount, { color: colors.primary }]}>500 ج.م</Text>
                                <Text style={[styles.transactionDate, { color: colors.orange500 }]}>متبقي 3 أيام</Text>
                            </View>
                        </View>

                        <View style={styles.transactionItem}>
                            <View style={styles.transactionLeft}>
                                <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvF4Tsqc1_N0JRVkRer25-x6bQ_Tab5R5jL51p4RAVqyoKXA99ZJM9C810LcEMZEJvT5ECpST3zJr8sHAq4_rlzHNL3LluIp2qvhAmaWswAzUFOHpj7WeoJbEuMXgRdRP4UNVm2JT_toUc7noygvteEu-NJNXGfk_lsOzROnKd_PwdSS2tXs_2CJc3Ng45rHr2Eoler3zWuaQmB3CJMAKYFHKsSCJGYrIeVnKbAx8etUixvEle_2j9MCPJn_jsCvzMIeDHTYr8vOpZ' }} style={styles.transactionAvatar} />
                                <View>
                                    <Text style={styles.transactionName}>سارة أحمد</Text>
                                    <View style={styles.transactionType}>
                                        <MaterialIcons name="arrow-downward" size={12} color={colors.blue500} />
                                        <Text style={styles.transactionTypeText}>استلفت منها</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.transactionRight}>
                                <Text style={[styles.transactionAmount, { color: colors.blue600 }]}>200 ج.م</Text>
                                <Text style={styles.transactionDate}>منذ يومين</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={{ height: 100 }} /> {/* Spacer for Bottom Tabs and FAB */}
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
                <MaterialIcons name="add" size={32} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundLight,
        paddingTop: Platform.OS === 'ios' ? 50 : 30, // Safe area approx
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'rgba(246, 248, 246, 0.9)',
        zIndex: 10,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    profilePic: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: 'rgba(14, 160, 62, 0.2)',
    },
    welcomeSubtitle: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate500,
    },
    welcomeTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    notificationBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.05)',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        marginBottom: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    cardTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    cardSubtitle: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
    },
    cardAction: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardActionText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.primary,
    },
    gaugeContainer: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    gaugeOuter: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 8,
        borderColor: colors.slate100,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    gaugeMock: {
        position: 'absolute',
        top: -8, left: -8, right: -8, bottom: -8,
        borderRadius: 88,
        borderWidth: 8,
        borderColor: colors.primary,
        borderTopColor: 'transparent',
        borderLeftColor: 'transparent',
        transform: [{ rotate: '-45deg' }],
    },
    gaugeInner: {
        alignItems: 'center',
    },
    scoreNumber: {
        fontFamily: fonts.cairoBold,
        fontSize: 36,
        color: colors.primary,
    },
    scoreText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate400,
    },
    financialSummary: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    financialBox: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.lg,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    financialLabel: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
        marginBottom: 4,
    },
    financialValue: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
    },
    sectionContainer: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    sectionTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate800,
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    quickActions: {
        gap: 16,
        paddingBottom: 8,
    },
    actionItem: {
        alignItems: 'center',
        width: 80,
        gap: 8,
    },
    actionBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    actionBtnPrimary: {
        backgroundColor: colors.primary,
    },
    actionBtnSecondary: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    actionText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate800,
    },
    transactionList: {
        gap: 12,
    },
    transactionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.lg,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.05)',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    transactionAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.slate100,
    },
    transactionName: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate900,
    },
    transactionType: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    transactionTypeText: {
        fontFamily: fonts.cairo,
        fontSize: 11,
        color: colors.slate400,
    },
    transactionRight: {
        alignItems: 'flex-start', // Because RTL, text-align left in original
    },
    transactionAmount: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
    },
    transactionDate: {
        fontFamily: fonts.cairoMedium,
        fontSize: 10,
        color: colors.slate400,
    },
    fab: {
        position: 'absolute',
        bottom: 100,
        left: 24, // Assuming RTL setup
        width: 64,
        height: 64,
        backgroundColor: colors.primary,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        zIndex: 50,
    },
});
