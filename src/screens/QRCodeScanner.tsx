import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts } from '../theme/theme';

export default function QRCodeScanner() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="close" size={28} color="#fff" />
                </TouchableOpacity>
            </View>

            <View style={styles.scannerOverlay}>
                <View style={styles.scanBox}>
                    {/* Corner highlights */}
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />

                    <MaterialIcons name="qr-code-scanner" size={80} color="rgba(255,255,255,0.7)" />
                </View>

                <Text style={styles.instructionText}>وجّه الكاميرا نحو رمز QR للمسح</Text>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.btn}>
                    <MaterialIcons name="photo-library" size={24} color="#fff" />
                    <Text style={styles.btnText}>اختيار من المعرض</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 16,
        zIndex: 10,
    },
    headerBtn: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    scannerOverlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
    scanBox: {
        width: 250,
        height: 250,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginBottom: 40,
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: colors.primary,
    },
    topLeft: { top: -2, left: -2, borderTopWidth: 4, borderLeftWidth: 4 },
    topRight: { top: -2, right: -2, borderTopWidth: 4, borderRightWidth: 4 },
    bottomLeft: { bottom: -2, left: -2, borderBottomWidth: 4, borderLeftWidth: 4 },
    bottomRight: { bottom: -2, right: -2, borderBottomWidth: 4, borderRightWidth: 4 },
    instructionText: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: '#fff',
        textAlign: 'center',
    },
    footer: {
        padding: 32,
        alignItems: 'center',
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 9999,
        gap: 12,
    },
    btnText: {
        fontFamily: fonts.cairoBold,
        fontSize: 14,
        color: '#fff',
    },
});
