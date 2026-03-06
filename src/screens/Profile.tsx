import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, fonts, layout } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Profile() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>الملف الشخصي</Text>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.navigate('Settings')}>
                    <MaterialIcons name="settings" size={24} color={colors.slate900} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Profile Info */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatarBorder}>
                            <Image
                                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4-3MfpFblEsf4k64g9yJAEegQw7mgqxUEmVhVWU4kB9PG45Gq7F2c4hdpkvAwYu3rDEp3SjWC220mQb1MTSkokf0nc30qIxXWkh_PYOLiUZ3Dj-ehAHUIr0XyLkNwALyJ23Vhv5_dC0sg2Sqt9PSXnRYaeJHYYuxHlhobk2LPT-hYaBWusGDrXe1UUt2bap3PP5FruCdu9b1Ecyn_PoJcX6xGpVjlYHX-phyfo0edTNWAyZNTACcuJLubuKo9nwyC8611mxtj7N_1' }}
                                style={styles.avatar}
                            />
                        </View>
                        <View style={styles.verifiedBadge}>
                            <MaterialIcons name="verified" size={16} color="#fff" />
                        </View>
                    </View>

                    <View style={styles.profileTextContainer}>
                        <Text style={styles.profileName}>أحمد محمد</Text>
                        <View style={styles.profileTags}>
                            <Text style={styles.trustedTag}>موثوق ⭐</Text>
                            <Text style={styles.dotSeparator}>•</Text>
                            <Text style={styles.memberTag}>عضو منذ ٢٠٢٣</Text>
                        </View>
                    </View>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>المعاملات</Text>
                        <Text style={styles.statValue}>٤,٥٠٠</Text>
                        <Text style={styles.statUnit}>ج.م</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>النقاط</Text>
                        <Text style={styles.statValue}>١٢٥٠</Text>
                        <Text style={styles.statUnit}>نقطة</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>الالتزام</Text>
                        <Text style={styles.statValue}>٩٨%</Text>
                        <Text style={styles.statUnit}>تقييم</Text>
                    </View>
                </View>

                {/* Settings List */}
                <View style={styles.settingsSection}>
                    <Text style={styles.settingsTitle}>الإعدادات العامة</Text>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingItemLeft}>
                            <View style={styles.settingIconBox}>
                                <MaterialIcons name="person" size={20} color={colors.primary} />
                            </View>
                            <Text style={styles.settingItemText}>تعديل الملف الشخصي</Text>
                        </View>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingItemLeft}>
                            <View style={styles.settingIconBox}>
                                <MaterialIcons name="notifications" size={20} color={colors.primary} />
                            </View>
                            <Text style={styles.settingItemText}>التنبيهات</Text>
                        </View>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingItemLeft}>
                            <View style={styles.settingIconBox}>
                                <MaterialIcons name="shield" size={20} color={colors.primary} />
                            </View>
                            <Text style={styles.settingItemText}>الخصوصية والأمان</Text>
                        </View>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
                        <View style={styles.settingItemLeft}>
                            <View style={styles.settingIconBox}>
                                <MaterialIcons name="language" size={20} color={colors.primary} />
                            </View>
                            <View>
                                <Text style={styles.settingItemText}>اللغة</Text>
                                <Text style={styles.settingSubtext}>العربية</Text>
                            </View>
                        </View>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.settingItem, styles.logoutItem]} activeOpacity={0.7} onPress={() => navigation.navigate('Login')}>
                        <View style={styles.settingItemLeft}>
                            <View style={[styles.settingIconBox, styles.logoutIconBox]}>
                                <MaterialIcons name="logout" size={20} color="#dc2626" />
                            </View>
                            <Text style={styles.logoutText}>تسجيل الخروج</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Version Info */}
                <View style={styles.versionInfo}>
                    <Text style={styles.versionText}>إصدار التطبيق 2.4.0 (مستقر)</Text>
                    <Text style={styles.versionSubtext}>DAYN - صنع بكل حب في مصر</Text>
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
        fontSize: 20,
        color: colors.slate900,
    },
    scrollContent: {
        paddingTop: 8,
    },
    profileSection: {
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 24,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarBorder: {
        width: 112,
        height: 112,
        borderRadius: 56,
        borderWidth: 4,
        borderColor: 'rgba(14, 160, 62, 0.2)',
        padding: 4,
    },
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 9999,
    },
    verifiedBadge: {
        position: 'absolute',
        bottom: 4,
        left: 4,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.primary,
        borderWidth: 2,
        borderColor: colors.backgroundLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileTextContainer: {
        alignItems: 'center',
    },
    profileName: {
        fontFamily: fonts.cairoBold,
        fontSize: 24,
        color: colors.slate900,
        marginBottom: 4,
    },
    profileTags: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    trustedTag: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.primary,
    },
    dotSeparator: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate500,
    },
    memberTag: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate500,
    },
    statsGrid: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        paddingVertical: 16,
        paddingHorizontal: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.slate100,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    statLabel: {
        fontFamily: fonts.cairoMedium,
        fontSize: 12,
        color: colors.slate500,
        marginBottom: 4,
    },
    statValue: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.primary,
    },
    statUnit: {
        fontFamily: fonts.cairo,
        fontSize: 10,
        color: colors.slate400,
    },
    settingsSection: {
        paddingHorizontal: 16,
        marginTop: 32,
        gap: 8,
    },
    settingsTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate500,
        paddingHorizontal: 8,
        marginBottom: 4,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: layout.borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.slate100,
    },
    settingItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    settingIconBox: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        borderRadius: layout.borderRadius.default,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingItemText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate800,
    },
    settingSubtext: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate500,
    },
    logoutItem: {
        backgroundColor: '#fef2f2',
        borderColor: '#fee2e2',
        marginTop: 16,
    },
    logoutIconBox: {
        backgroundColor: '#fecaca',
    },
    logoutText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: '#dc2626',
    },
    versionInfo: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    versionText: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate400,
    },
    versionSubtext: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate400,
        marginTop: 4,
    },
});
