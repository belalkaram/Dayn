import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Platform, Modal, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function Settings() {
    const navigation = useNavigation();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = useState(false);
    const [biometricsEnabled, setBiometricsEnabled] = useState(true);

    // Modal states
    const [editProfileModalVisible, setEditProfileModalVisible] = useState(false);
    const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
    const [languageModalVisible, setLanguageModalVisible] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('العربية');

    // Values that simulate saving form data
    const [profileName, setProfileName] = useState('أحمد محمد');
    const [profilePhone, setProfilePhone] = useState('٠١٠١٢٣٤٥٦٧٨');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>الإعدادات</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Account Section */}
                <Text style={styles.sectionTitle}>الحساب</Text>
                <View style={styles.settingsGroup}>
                    <TouchableOpacity style={styles.settingItem} onPress={() => setEditProfileModalVisible(true)}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="person" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>المعلومات الشخصية</Text>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>
                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => setChangePasswordModalVisible(true)}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="lock" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>تغيير كلمة المرور</Text>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>
                </View>

                {/* Preferences Section */}
                <Text style={styles.sectionTitle}>التفضيلات</Text>
                <View style={styles.settingsGroup}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="notifications" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>التنبيهات والإشعارات</Text>
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            trackColor={{ false: colors.slate300, true: colors.primary }}
                            thumbColor="#fff"
                        />
                    </View>
                    <View style={styles.divider} />

                    <View style={styles.settingItem}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="dark-mode" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>الوضع الليلي</Text>
                        <Switch
                            value={darkModeEnabled}
                            onValueChange={setDarkModeEnabled}
                            trackColor={{ false: colors.slate300, true: colors.primary }}
                            thumbColor="#fff"
                        />
                    </View>
                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.settingItem} onPress={() => setLanguageModalVisible(true)}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="language" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>اللغة</Text>
                        <View style={styles.valueRow}>
                            <Text style={styles.valueText}>{selectedLanguage}</Text>
                            <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Security Section */}
                <Text style={styles.sectionTitle}>الأمان والخصوصية</Text>
                <View style={styles.settingsGroup}>
                    <View style={styles.settingItem}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="fingerprint" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>استخدام البصمة للدخول</Text>
                        <Switch
                            value={biometricsEnabled}
                            onValueChange={setBiometricsEnabled}
                            trackColor={{ false: colors.slate300, true: colors.primary }}
                            thumbColor="#fff"
                        />
                    </View>
                    <View style={styles.divider} />
                    <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('KYC' as never)}>
                        <View style={styles.settingIconBox}>
                            <MaterialIcons name="verified-user" size={20} color={colors.slate600} />
                        </View>
                        <Text style={styles.settingLabel}>توثيق الهوية (KYC)</Text>
                        <MaterialIcons name="chevron-left" size={24} color={colors.slate400} />
                    </TouchableOpacity>
                </View>

                {/* Danger Zone */}
                <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate('Login' as never)}>
                    <MaterialIcons name="logout" size={20} color="#ef4444" />
                    <Text style={styles.logoutText}>تسجيل الخروج</Text>
                </TouchableOpacity>

            </ScrollView>

            {/* Edit Profile Modal */}
            <Modal visible={editProfileModalVisible} animationType="slide" transparent={true} onRequestClose={() => setEditProfileModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>تعديل المعلومات الشخصية</Text>
                            <TouchableOpacity onPress={() => setEditProfileModalVisible(false)} style={styles.closeBtn}>
                                <MaterialIcons name="close" size={24} color={colors.slate500} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.inputLabel}>الاسم الكامل</Text>
                        <TextInput style={styles.input} value={profileName} onChangeText={setProfileName} />

                        <Text style={styles.inputLabel}>رقم الهاتف</Text>
                        <TextInput style={styles.input} value={profilePhone} onChangeText={setProfilePhone} keyboardType="phone-pad" />

                        <TouchableOpacity style={styles.saveBtn} onPress={() => setEditProfileModalVisible(false)}>
                            <Text style={styles.saveBtnText}>حفظ التغييرات</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Change Password Modal */}
            <Modal visible={changePasswordModalVisible} animationType="slide" transparent={true} onRequestClose={() => setChangePasswordModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>تغيير كلمة المرور</Text>
                            <TouchableOpacity onPress={() => setChangePasswordModalVisible(false)} style={styles.closeBtn}>
                                <MaterialIcons name="close" size={24} color={colors.slate500} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.inputLabel}>كلمة المرور الحالية</Text>
                        <TextInput style={styles.input} placeholder="••••••••" secureTextEntry />

                        <Text style={styles.inputLabel}>كلمة المرور الجديدة</Text>
                        <TextInput style={styles.input} placeholder="••••••••" secureTextEntry />

                        <Text style={styles.inputLabel}>تأكيد كلمة المرور الجديدة</Text>
                        <TextInput style={styles.input} placeholder="••••••••" secureTextEntry />

                        <TouchableOpacity style={styles.saveBtn} onPress={() => setChangePasswordModalVisible(false)}>
                            <Text style={styles.saveBtnText}>تحديث كلمة المرور</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Language Modal */}
            <Modal visible={languageModalVisible} animationType="fade" transparent={true} onRequestClose={() => setLanguageModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>اختر اللغة</Text>
                            <TouchableOpacity onPress={() => setLanguageModalVisible(false)} style={styles.closeBtn}>
                                <MaterialIcons name="close" size={24} color={colors.slate500} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.radioOption} onPress={() => { setSelectedLanguage('العربية'); setLanguageModalVisible(false); }}>
                            <Text style={styles.radioText}>العربية (Arabic)</Text>
                            {selectedLanguage === 'العربية' && <MaterialIcons name="check-circle" size={24} color={colors.primary} />}
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity style={styles.radioOption} onPress={() => { setSelectedLanguage('English'); setLanguageModalVisible(false); }}>
                            <Text style={styles.radioText}>English</Text>
                            {selectedLanguage === 'English' && <MaterialIcons name="check-circle" size={24} color={colors.primary} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
    sectionTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate500,
        marginBottom: 8,
        marginTop: 16,
        marginHorizontal: 8,
    },
    settingsGroup: {
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.slate200,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    settingIconBox: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.slate50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingLabel: {
        flex: 1,
        fontFamily: fonts.cairoBold,
        fontSize: 15,
        color: colors.slate900,
    },
    valueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    valueText: {
        fontFamily: fonts.cairo,
        fontSize: 14,
        color: colors.slate500,
    },
    divider: {
        height: 1,
        backgroundColor: colors.slate100,
        marginLeft: 64, // align with text
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fee2e2',
        height: 56,
        borderRadius: layout.borderRadius.lg,
        marginTop: 40,
        marginBottom: 24,
        gap: 8,
    },
    logoutText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#ef4444',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: colors.slate900,
    },
    closeBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.slate50,
        borderRadius: 20,
    },
    inputLabel: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate700,
        marginBottom: 8,
    },
    input: {
        fontFamily: fonts.cairoMedium,
        backgroundColor: colors.slate50,
        borderWidth: 1,
        borderColor: colors.slate200,
        borderRadius: layout.borderRadius.lg,
        padding: 16,
        fontSize: 16,
        marginBottom: 16,
        color: colors.slate900,
        textAlign: 'right', // Support RTL typing
    },
    saveBtn: {
        backgroundColor: colors.primary,
        borderRadius: layout.borderRadius.lg,
        padding: 16,
        alignItems: 'center',
        marginTop: 16,
        elevation: 2,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    saveBtnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#fff',
    },
    radioOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 8,
    },
    radioText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate800,
    },
});
