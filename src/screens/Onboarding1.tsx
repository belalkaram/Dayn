import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, fonts, layout } from '../theme/theme';

type RootStackParamList = {
    Onboarding2: undefined;
    Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Onboarding1() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.container}>
            {/* Top Navigation */}
            <View style={styles.topNav}>
                <View style={styles.logoRow}>
                    <View style={styles.logoBox}>
                        <MaterialIcons name="account-balance-wallet" size={20} color="#fff" />
                    </View>
                    <Text style={styles.appName}>دَيْن</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.skipText}>تخطي</Text>
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.mainContent}>
                {/* Illustration Section */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.illustrationBgBlur} />
                    <ImageBackground
                        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzuj31Vqs83MkrqYkAyhZ-1vFdCKa_JAWeQCaSH9t77pW6HZKebprHPQ1JTQ1I8yw1K-xI_wmM-B0nB12iJSrcg3LtAn5kt7yT2mLSXsh6m9bj7LSot7ZfSBxsA-p3KDpbqYKEwiR2ZOd4A0HOnnPIjQOQVOQdMww3I7GKTBh5m-MkGbuGGtxZpBRrDMi8KuM-rAiY28czBktpEeaxWPbtzUphgK32Hn8f0WGjY3BVWzJXDsUerTxx69PdlLx-BaqjAUHYJfhT35ox' }}
                        style={styles.imageBackground}
                        imageStyle={{ borderRadius: layout.borderRadius.xl }}
                    >
                        <View style={styles.gradientOverlay} />
                    </ImageBackground>
                </View>

                {/* Text Content */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>سجل ديونك بسهولة</Text>
                    <Text style={styles.description}>
                        انسى الدفاتر، سجل كل قرش ليك أو عليك مع صحابك بضغطة واحدة.
                    </Text>
                </View>

                {/* Pagination */}
                <View style={styles.pagination}>
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>
            </View>

            {/* Footer Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.nextButton}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('Onboarding2')}
                >
                    <Text style={styles.nextButtonText}>التالي</Text>
                    <MaterialIcons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundLight,
    },
    topNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 20,
    },
    logoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoBox: {
        width: 32,
        height: 32,
        backgroundColor: colors.primary,
        borderRadius: layout.borderRadius.default,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8, // RTL adjust
    },
    appName: {
        fontFamily: fonts.interBold,
        fontSize: 20,
        color: colors.primary,
    },
    skipText: {
        fontFamily: fonts.interBold,
        fontSize: 16,
        color: colors.primary,
    },
    mainContent: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 20,
    },
    illustrationContainer: {
        width: '100%',
        aspectRatio: 1,
        maxWidth: 300,
        marginBottom: 32,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    illustrationBgBlur: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(14, 160, 62, 0.05)',
        borderRadius: 9999,
        transform: [{ scale: 1.2 }],
    },
    imageBackground: {
        width: '100%',
        height: '100%',
        borderRadius: layout.borderRadius.xl,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 5,
    },
    gradientOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
    },
    textContainer: {
        alignItems: 'center',
        maxWidth: 320,
    },
    title: {
        fontFamily: fonts.cairoBold,
        fontSize: 28,
        color: colors.slate900,
        marginBottom: 16,
        textAlign: 'center',
    },
    description: {
        fontFamily: fonts.cairo,
        fontSize: 16,
        color: colors.slate600,
        textAlign: 'center',
        lineHeight: 28,
    },
    pagination: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
        gap: 8,
    },
    dot: {
        height: 8,
        width: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(14, 160, 62, 0.2)',
    },
    dotActive: {
        width: 24,
        backgroundColor: colors.primary,
    },
    footer: {
        padding: 24,
        paddingBottom: 40,
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: layout.borderRadius.lg,
        elevation: 3,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    nextButtonText: {
        fontFamily: fonts.cairoBold,
        fontSize: 18,
        color: '#fff',
        marginLeft: 8,
    },
});
