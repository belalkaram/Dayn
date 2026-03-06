import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, layout } from '../theme/theme';

export default function Trust() {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>مؤشر الثقة</Text>
                <TouchableOpacity style={styles.headerBtn}>
                    <MaterialIcons name="info-outline" size={24} color={colors.slate900} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Score Gauge Section */}
                <View style={styles.card}>
                    <View style={styles.gaugeWrapper}>
                        <View style={styles.gaugeContainer}>
                            <View style={styles.gaugeArc} />
                            <View style={[styles.gaugeFill, { transform: [{ rotate: '110deg' }] }]} />
                        </View>
                        <View style={styles.gaugeCenter}>
                            <Text style={styles.scoreText}>850</Text>
                            <Text style={styles.scoreSubtext}>من 1000</Text>
                        </View>
                    </View>

                    <View style={styles.statusBox}>
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusBadgeText}>درجة ممتازة</Text>
                        </View>
                        <Text style={styles.statusDesc}>ثقتك في السوق عالية جداً وده بيخليك مستخدم موثوق</Text>
                    </View>
                </View>

                {/* Progress Chart */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>تطور مستواك</Text>
                    <View style={styles.chartCard}>
                        <View style={styles.chartBars}>
                            <View style={styles.chartCol}>
                                <View style={[styles.bar, { height: 48, backgroundColor: 'rgba(14, 160, 62, 0.2)' }]} />
                                <Text style={styles.chartLabel}>يناير</Text>
                            </View>
                            <View style={styles.chartCol}>
                                <View style={[styles.bar, { height: 64, backgroundColor: 'rgba(14, 160, 62, 0.4)' }]} />
                                <Text style={styles.chartLabel}>فبراير</Text>
                            </View>
                            <View style={styles.chartCol}>
                                <View style={[styles.bar, { height: 80, backgroundColor: 'rgba(14, 160, 62, 0.6)' }]} />
                                <Text style={styles.chartLabel}>مارس</Text>
                            </View>
                            <View style={styles.chartCol}>
                                <View style={[styles.bar, { height: 96, backgroundColor: 'rgba(14, 160, 62, 0.8)' }]} />
                                <Text style={styles.chartLabel}>ابريل</Text>
                            </View>
                            <View style={styles.chartCol}>
                                <View style={[styles.bar, { height: 112, backgroundColor: colors.primary, borderTopWidth: 2, borderTopColor: 'rgba(255,255,255,0.2)' }]} />
                                <Text style={[styles.chartLabel, { color: colors.primary, fontFamily: fonts.cairoBold }]}>مايو</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Why this score? */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>ليه درجتك كدة؟</Text>

                    <View style={styles.reasonList}>
                        <View style={styles.reasonCard}>
                            <View style={styles.reasonIconBox}>
                                <MaterialIcons name="speed" size={20} color={colors.primary} />
                            </View>
                            <View style={styles.reasonTextContainer}>
                                <Text style={styles.reasonTitle}>سرعة السداد</Text>
                                <Text style={styles.reasonDesc}>بتسدد قبل ميعادك بـ 3 أيام في المتوسط</Text>
                            </View>
                            <Text style={styles.reasonScore}>+40</Text>
                        </View>

                        <View style={styles.reasonCard}>
                            <View style={styles.reasonIconBox}>
                                <MaterialIcons name="account-balance-wallet" size={20} color={colors.primary} />
                            </View>
                            <View style={styles.reasonTextContainer}>
                                <Text style={styles.reasonTitle}>حجم المديونية</Text>
                                <Text style={styles.reasonDesc}>استخدامك للرصيد متوازن ومناسب لدخلك</Text>
                            </View>
                            <Text style={styles.reasonScore}>+25</Text>
                        </View>

                        <View style={styles.reasonCard}>
                            <View style={styles.reasonIconBox}>
                                <MaterialIcons name="groups" size={20} color={colors.primary} />
                            </View>
                            <View style={styles.reasonTextContainer}>
                                <Text style={styles.reasonTitle}>الثقة الاجتماعية</Text>
                                <Text style={styles.reasonDesc}>عندك 15 صديق موثوق على التطبيق</Text>
                            </View>
                            <Text style={styles.reasonScore}>+15</Text>
                        </View>
                    </View>
                </View>

                {/* How to improve */}
                <View style={[styles.section, styles.lastSection]}>
                    <Text style={styles.sectionTitle}>إزاي تعلي مؤشرك؟</Text>
                    <View style={styles.improveCard}>
                        <View style={styles.tipItem}>
                            <MaterialIcons name="check-circle" size={16} color={colors.primary} style={styles.tipIcon} />
                            <Text style={styles.tipText}>حاول تسدد المعاملات الصغيرة بسرعة عشان ترفع نشاط حسابك.</Text>
                        </View>
                        <View style={styles.tipItem}>
                            <MaterialIcons name="check-circle" size={16} color={colors.primary} style={styles.tipIcon} />
                            <Text style={styles.tipText}>ادعو ناس ثقة من معارفك يستخدموا DAYN.</Text>
                        </View>

                        <TouchableOpacity style={styles.moreBtn} activeOpacity={0.8}>
                            <Text style={styles.moreBtnText}>اعرف أكتر عن النصايح</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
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
        backgroundColor: 'rgba(246, 248, 246, 0.9)',
        zIndex: 10,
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
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        marginBottom: 24,
    },
    gaugeWrapper: {
        alignItems: 'center',
        marginTop: 16,
    },
    gaugeContainer: {
        position: 'relative',
        width: 200,
        height: 100,
        overflow: 'hidden',
        marginBottom: -40,
    },
    gaugeArc: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 15,
        borderColor: '#cfe7d7', // Light green
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
        transform: [{ rotate: '-45deg' }],
    },
    gaugeFill: {
        position: 'absolute',
        top: 0, left: 0,
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 15,
        borderColor: colors.primary,
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
    },
    gaugeCenter: {
        alignItems: 'center',
        zIndex: 10,
    },
    scoreText: {
        fontFamily: fonts.cairoBold,
        fontSize: 48,
        color: colors.primary,
    },
    scoreSubtext: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate500,
        marginTop: -8,
    },
    statusBox: {
        alignItems: 'center',
        marginTop: 24,
    },
    statusBadge: {
        backgroundColor: 'rgba(14, 160, 62, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderRadius: 9999,
        marginBottom: 8,
    },
    statusBadgeText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.primary,
    },
    statusDesc: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate600,
        textAlign: 'center',
    },
    section: {
        marginBottom: 24,
    },
    lastSection: {
        marginBottom: 8,
    },
    sectionTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
        marginBottom: 16,
    },
    chartCard: {
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
    },
    chartBars: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 128,
        gap: 8,
    },
    chartCol: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 8,
    },
    bar: {
        width: '100%',
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
    },
    chartLabel: {
        fontFamily: fonts.cairo,
        fontSize: 10,
        color: colors.slate500,
    },
    reasonList: {
        gap: 12,
    },
    reasonCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: layout.borderRadius.xl,
        borderWidth: 1,
        borderColor: 'rgba(14, 160, 62, 0.1)',
        gap: 16,
    },
    reasonIconBox: {
        width: 40,
        height: 40,
        borderRadius: layout.borderRadius.default,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    reasonTextContainer: {
        flex: 1,
    },
    reasonTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate900,
    },
    reasonDesc: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate500,
    },
    reasonScore: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.primary,
    },
    improveCard: {
        backgroundColor: 'rgba(14, 160, 62, 0.05)',
        borderRadius: layout.borderRadius.xl,
        padding: 16,
        borderRightWidth: 4,
        borderRightColor: colors.primary,
    },
    tipItem: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
        alignItems: 'flex-start',
    },
    tipIcon: {
        marginTop: 4,
    },
    tipText: {
        flex: 1,
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate800,
        lineHeight: 24,
    },
    moreBtn: {
        backgroundColor: colors.primary,
        paddingVertical: 12,
        borderRadius: layout.borderRadius.default,
        alignItems: 'center',
        marginTop: 8,
    },
    moreBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#fff',
    },
});
