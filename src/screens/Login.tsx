import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';

type RootStackParamList = {
    MainApp: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Login() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <ScrollView contentContainerStyle={styles.container} bounces={false}>
            <View style={styles.topSection}>
                <View style={styles.logoBox}>
                    <MaterialIcons name="payments" size={48} color={colors.primary} />
                </View>
                <Text style={styles.title}>أهلاً بيك في دَين</Text>
                <Text style={styles.subtitle}>سجل دخولك لإدارة ديونك بسهولة</Text>
            </View>

            <View style={styles.formSection}>
                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>رقم الهاتف</Text>
                    <View style={styles.inputWrapper}>
                        <View style={styles.countryCode}>
                            <Image
                                source={{ uri: 'https://cdn.iconscout.com/icon/free/png-256/egypt-flag-country-nation-union-empire-32948.png' }}
                                style={styles.flagIcon}
                            />
                            <Text style={styles.countryCodeText} dir="ltr">+20</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="123 456 7890"
                            placeholderTextColor={colors.slate400}
                            keyboardType="phone-pad"
                        />
                        <View style={styles.phoneIcon}>
                            <MaterialIcons name="phone-iphone" size={20} color={colors.slate400} />
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.loginButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('MainApp')}
                >
                    <Text style={styles.loginButtonText}>دخول</Text>
                </TouchableOpacity>

                <View style={styles.dividerContainer}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>أو التسجيل بواسطة</Text>
                    <View style={styles.dividerLine} />
                </View>

                <View style={styles.socialContainer}>
                    <TouchableOpacity style={styles.socialButton}>
                        <Image
                            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }}
                            style={styles.socialIcon}
                        />
                        <Text style={styles.socialButtonText}>جوجل</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialButton}>
                        <Image
                            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/124/124010.png' }}
                            style={styles.socialIcon}
                        />
                        <Text style={styles.socialButtonText}>فيسبوك</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    بالتسجيل أنت توافق على{' '}
                    <Text style={styles.linkText}>الشروط والأحكام</Text>{' '}
                    و{' '}
                    <Text style={styles.linkText}>سياسة الخصوصية</Text>
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: colors.backgroundLight,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 24,
    },
    topSection: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    logoBox: {
        width: 80,
        height: 80,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        borderRadius: layout.borderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    title: {
        fontFamily: fonts.cairoBold,
        fontSize: 32,
        color: colors.slate900,
        textAlign: 'center',
        paddingHorizontal: 16,
    },
    subtitle: {
        fontFamily: fonts.cairo,
        fontSize: 16,
        color: colors.slate500,
        marginTop: 8,
    },
    formSection: {
        width: '100%',
        maxWidth: 480,
        alignSelf: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    inputContainer: {
        marginBottom: 24,
    },
    inputLabel: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate700,
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.slate200,
        borderRadius: layout.borderRadius.lg,
        overflow: 'hidden',
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.slate50,
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderLeftWidth: 1,
        borderLeftColor: colors.slate200,
    },
    flagIcon: {
        width: 24,
        height: 16,
        borderRadius: 2,
        marginRight: 8,
    },
    countryCodeText: {
        fontFamily: fonts.interMedium,
        fontSize: 14,
        color: colors.slate600,
    },
    input: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 16,
        fontFamily: fonts.interMedium,
        fontSize: 18,
        color: colors.slate900,
        textAlign: 'left', // Keep LTR for phone numbers
    },
    phoneIcon: {
        paddingHorizontal: 16,
    },
    loginButton: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: layout.borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    loginButtonText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 32,
        gap: 16,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.slate200,
    },
    dividerText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate400,
    },
    socialContainer: {
        flexDirection: 'row',
        gap: 16,
    },
    socialButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.slate200,
        borderRadius: layout.borderRadius.lg,
        gap: 12,
    },
    socialIcon: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    socialButtonText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: colors.slate700,
    },
    footer: {
        marginTop: 'auto',
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate400,
        textAlign: 'center',
        lineHeight: 20,
    },
    linkText: {
        fontFamily: fonts.cairoBold,
        color: colors.primary,
        textDecorationLine: 'underline',
    },
});
