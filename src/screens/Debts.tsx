import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function Debts() {
    const navigation = useNavigation();
    const [hasDebt, setHasDebt] = useState(true);
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>تفاصيل الدَّين</Text>
                <TouchableOpacity style={styles.headerBtn} onPress={() => setHasDebt(!hasDebt)}>
                    <MaterialIcons name={hasDebt ? "visibility-off" : "visibility"} size={24} color={colors.slate900} />
                </TouchableOpacity>
            </View>

            {hasDebt ? (
                <>
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                        {/* Friend Profile */}
                        <View style={styles.profileSection}>
                            <View style={styles.avatarBorder}>
                                <Image
                                    source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWWwIuXVFzRukLY1k6ILjje7juFkDiing6t15rAr-EuPFmZ0DdKKoT_hA6frPK440RQPPjfveSYaGkdS_hSWNTW2ykv7JSwJlZ3EtlN8b4OZJPA7A_8kNc_Bm9MdT2u8VeBR1NvV2VhGro1QPRN2-3Z7F7H9GaSbM0jQSBdV_rBxfmVi4YKkBO2KDJw-5-sb0PytgcRR6H5_o7QmTY82KXHYsiTwjNNl0HXh1Gr3Zm5BDm_9Y_e1H5KYb5Ln7f30XLdBLHh1aJNLu5' }}
                                    style={styles.avatar}
                                />
                            </View>
                            <Text style={styles.profileName}>أحمد محمد</Text>
                            <Text style={styles.profileRelation}>صديق مقرب</Text>
                        </View>

                        {/* Summary Cards */}
                        <View style={styles.summaryGrid}>
                            <View style={styles.summaryCard}>
                                <Text style={styles.summaryLabel}>المبلغ الإجمالي</Text>
                                <Text style={styles.summaryValue}>٥٠٠ ج.م</Text>
                            </View>
                            <View style={styles.summaryCard}>
                                <Text style={styles.summaryLabel}>الحالة</Text>
                                <View style={styles.statusRow}>
                                    <View style={styles.statusDot} />
                                    <Text style={styles.summaryValue}>قيد الانتظار</Text>
                                </View>
                            </View>
                            <View style={[styles.summaryCard, { width: '100%' }]}>
                                <Text style={styles.summaryLabel}>الأيام المتبقية</Text>
                                <Text style={[styles.summaryValue, { color: colors.slate900 }]}>٣ أيام (٢٥ أكتوبر)</Text>
                            </View>
                        </View>

                        {/* Activity Timeline */}
                        <View style={styles.timelineSection}>
                            <Text style={styles.timelineTitle}>سجل النشاط</Text>

                            <View style={styles.timelineContainer}>
                                {/* Item 1 */}
                                <View style={styles.timelineRow}>
                                    <View style={styles.timelineIconContainer}>
                                        <View style={[styles.iconWrapper, { backgroundColor: colors.primary }]}>
                                            <MaterialIcons name="add" size={20} color="#fff" />
                                        </View>
                                        <View style={styles.timelineLine} />
                                    </View>
                                    <View style={styles.timelineContent}>
                                        <Text style={styles.timelineItemTitle}>تم إضافة الدين</Text>
                                        <Text style={styles.timelineItemDate}>١٠ أكتوبر ٢٠٢٣</Text>
                                    </View>
                                </View>

                                {/* Item 2 */}
                                <View style={styles.timelineRow}>
                                    <View style={styles.timelineIconContainer}>
                                        <View style={[styles.iconWrapper, { backgroundColor: 'rgba(14, 160, 62, 0.2)' }]}>
                                            <MaterialIcons name="notifications" size={20} color={colors.primary} />
                                        </View>
                                        <View style={styles.timelineLine} />
                                    </View>
                                    <View style={styles.timelineContent}>
                                        <Text style={styles.timelineItemTitle}>تم إرسال تذكير</Text>
                                        <Text style={styles.timelineItemDate}>١٥ أكتوبر ٢٠٢٣</Text>
                                    </View>
                                </View>

                                {/* Item 3 */}
                                <View style={styles.timelineRow}>
                                    <View style={styles.timelineIconContainer}>
                                        <View style={[styles.iconWrapper, { backgroundColor: 'rgba(14, 160, 62, 0.2)' }]}>
                                            <MaterialIcons name="payments" size={20} color={colors.primary} />
                                        </View>
                                    </View>
                                    <View style={[styles.timelineContent, { paddingBottom: 0 }]}>
                                        <Text style={styles.timelineItemTitle}>دفعة جزئية - ١٠٠ ج.م</Text>
                                        <Text style={styles.timelineItemDate}>٢٠ أكتوبر ٢٠٢٣</Text>
                                        <View style={styles.timelineNoteBox}>
                                            <Text style={styles.timelineNoteText}>"دفعتهم كاش وأنا في الشغل"</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={{ height: 100 }} />
                    </ScrollView>

                    {/* Fixed Action Button */}
                    <TouchableOpacity style={styles.fab} activeOpacity={0.8} onPress={() => navigation.navigate('AddDebt' as never)}>
                        <MaterialIcons name="add" size={32} color="#fff" />
                    </TouchableOpacity>
                </>
            ) : (
                <View style={styles.emptyContainer}>
                    <MaterialIcons name="receipt-long" size={80} color={colors.slate200} />
                    <Text style={styles.emptyTitle}>لا توجد ديون حالياً</Text>
                    <Text style={styles.emptySubtitle}>يبدو أنك خالٍ من الديون! يمكنك إضافة دين جديد متى شئت.</Text>
                    <TouchableOpacity style={styles.addDebtBtn} onPress={() => navigation.navigate('AddDebt' as never)}>
                        <Text style={styles.addDebtBtnText}>إضافة دَين الآن</Text>
                    </TouchableOpacity>
                </View>
            )}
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
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(14, 160, 62, 0.1)',
    },
    headerBtn: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    scrollContent: {
        paddingBottom: 24,
    },
    profileSection: {
        alignItems: 'center',
        padding: 24,
    },
    avatarBorder: {
        width: 128,
        height: 128,
        borderRadius: 64,
        borderWidth: 4,
        borderColor: 'rgba(14, 160, 62, 0.2)',
        marginBottom: 16,
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    profileName: {
        fontFamily: fonts.cairoBold,
        fontSize: 24,
        color: colors.slate900,
    },
    profileRelation: {
        fontFamily: fonts.cairoMedium,
        fontSize: 16,
        color: colors.primary,
    },
    summaryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
    },
    summaryCard: {
        flex: 1,
        minWidth: 140,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        borderRadius: layout.borderRadius.xl,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.05)',
    },
    summaryLabel: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate600,
        marginBottom: 8,
    },
    summaryValue: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
        color: colors.primary,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#eab308', // yellow-500
    },
    timelineSection: {
        paddingTop: 24,
    },
    timelineTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    timelineContainer: {
        paddingHorizontal: 24,
    },
    timelineRow: {
        flexDirection: 'row',
    },
    timelineIconContainer: {
        alignItems: 'center',
        width: 40,
        marginRight: 16,
    },
    iconWrapper: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: 'rgba(14, 160, 62, 0.2)',
        marginVertical: 4,
    },
    timelineContent: {
        flex: 1,
        paddingBottom: 32,
    },
    timelineItemTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
        marginBottom: 4,
    },
    timelineItemDate: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate500,
    },
    timelineNoteBox: {
        marginTop: 8,
        padding: 12,
        backgroundColor: 'rgba(14, 160, 62, 0.05)',
        borderRadius: layout.borderRadius.lg,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
    },
    timelineNoteText: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate600,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        left: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        zIndex: 50,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    emptyTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
        color: colors.slate900,
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
        textAlign: 'center',
        marginBottom: 24,
    },
    addDebtBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: layout.borderRadius.full,
        elevation: 2,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    addDebtBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#fff',
    },
});
