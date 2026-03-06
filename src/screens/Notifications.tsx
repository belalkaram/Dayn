import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function Notifications() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>التنبيهات</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Unread Message */}
                <TouchableOpacity style={[styles.notificationCard, styles.unreadCard]} activeOpacity={0.7}>
                    <View style={styles.iconBoxPrimary}>
                        <MaterialIcons name="notifications-active" size={24} color={colors.primary} />
                    </View>
                    <View style={styles.textContent}>
                        <Text style={styles.titleText}>تذكير سداد</Text>
                        <Text style={styles.descText}>اقترب موعد سداد دينك لـ "أحمد محمد" (٥٠٠ ج.م).</Text>
                        <Text style={styles.timeText}>منذ ساعتين</Text>
                    </View>
                    <View style={styles.unreadDot} />
                </TouchableOpacity>

                {/* Read Message 1 */}
                <TouchableOpacity style={styles.notificationCard} activeOpacity={0.7}>
                    <View style={styles.iconBoxSecondary}>
                        <MaterialIcons name="check-circle" size={24} color={colors.slate500} />
                    </View>
                    <View style={styles.textContent}>
                        <Text style={styles.titleText}>تم الموافقة على الدَين</Text>
                        <Text style={styles.descText}>وافق "مصطفى" على طلب الدَين الذي قمت بإضافته مسُبقاً.</Text>
                        <Text style={styles.timeText}>أمس، ٠٤:٣٠ م</Text>
                    </View>
                </TouchableOpacity>

                {/* Read Message 2 */}
                <TouchableOpacity style={styles.notificationCard} activeOpacity={0.7}>
                    <View style={styles.iconBoxPrimary}>
                        <MaterialIcons name="trending-up" size={24} color={colors.primary} />
                    </View>
                    <View style={styles.textContent}>
                        <Text style={styles.titleText}>ارتفاع مؤشر الثقة</Text>
                        <Text style={styles.descText}>مبروك! ارتفع مؤشر الثقة الخاص بك بمقدار +10 نقاط لالتزامك بالسداد.</Text>
                        <Text style={styles.timeText}>٢٥ أكتوبر</Text>
                    </View>
                </TouchableOpacity>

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
        gap: 12,
    },
    notificationCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: layout.borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.slate100,
        alignItems: 'flex-start',
        gap: 16,
    },
    unreadCard: {
        backgroundColor: 'rgba(14, 160, 62, 0.03)',
        borderColor: 'rgba(14, 160, 62, 0.2)',
    },
    iconBoxPrimary: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconBoxSecondary: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.slate100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textContent: {
        flex: 1,
    },
    titleText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
        marginBottom: 4,
    },
    descText: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate600,
        marginBottom: 8,
        lineHeight: 22,
    },
    timeText: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate400,
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
        marginTop: 6,
    },
});
