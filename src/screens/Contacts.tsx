import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Image, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, layout } from '../theme/theme';

export default function Contacts() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-forward" size={24} color={colors.slate900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>الأصدقاء وجهات الاتصال</Text>
                <TouchableOpacity style={styles.headerBtn}>
                    <MaterialIcons name="person-add" size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBox}>
                    <MaterialIcons name="search" size={24} color={colors.slate400} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="ابحث بالاسم أو رقم الهاتف..."
                        placeholderTextColor={colors.slate400}
                    />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                <Text style={styles.sectionTitle}>مستخدمين DAYN في جهات اتصالك</Text>

                <View style={styles.contactsList}>
                    {/* Contact 1 */}
                    <TouchableOpacity style={styles.contactItem} activeOpacity={0.7}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWWwIuXVFzRukLY1k6ILjje7juFkDiing6t15rAr-EuPFmZ0DdKKoT_hA6frPK440RQPPjfveSYaGkdS_hSWNTW2ykv7JSwJlZ3EtlN8b4OZJPA7A_8kNc_Bm9MdT2u8VeBR1NvV2VhGro1QPRN2-3Z7F7H9GaSbM0jQSBdV_rBxfmVi4YKkBO2KDJw-5-sb0PytgcRR6H5_o7QmTY82KXHYsiTwjNNl0HXh1Gr3Zm5BDm_9Y_e1H5KYb5Ln7f30XLdBLHh1aJNLu5' }}
                            style={styles.avatar}
                        />
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactName}>أحمد محمد</Text>
                            <Text style={styles.contactPhone}>01x xxxx xxxx</Text>
                        </View>
                        <View style={styles.trustedBadge}>
                            <MaterialIcons name="verified" size={14} color="#fff" />
                            <Text style={styles.trustedText}>موثوق</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Contact 2 */}
                    <TouchableOpacity style={styles.contactItem} activeOpacity={0.7}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFf9Io-tpo3jHnvnb9GzSi5SOz-DPOsAb9FqvI1dvFssHEQwyvywL9K6LQnvEgZsd2eMELDBhuEfDg5mGpScpjphx6WJtjQ5QfNtDj1eWVMBzqI2IuDzF3FwzVNw9Oxnxcl48lsboh_9wpGtg6ennZsvhJKfmnTVYX8cPph9Zy6WyTMMf58F2Rx1iQr2yab3qmwUMUfMfGJaTcAOvHRL-puntyVnUw0OMGpz0dw9uu2B1GUscdeR6QM53uFz5hidQKSrn-KnGpcrwX' }}
                            style={styles.avatar}
                        />
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactName}>طارق حسن</Text>
                            <Text style={styles.contactPhone}>01x xxxx xxxx</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>دعوة للتطبيق</Text>

                <View style={styles.contactsList}>
                    {/* Invite Contact */}
                    <View style={styles.contactItem}>
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarLetter}>م</Text>
                        </View>
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactName}>محمود علي</Text>
                            <Text style={styles.contactPhone}>01x xxxx xxxx</Text>
                        </View>
                        <TouchableOpacity style={styles.inviteBtn}>
                            <Text style={styles.inviteText}>دعوة</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.contactItem}>
                        <View style={[styles.avatarPlaceholder, { backgroundColor: colors.blue500 }]}>
                            <Text style={styles.avatarLetter}>ك</Text>
                        </View>
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactName}>كريم جمال</Text>
                            <Text style={styles.contactPhone}>01x xxxx xxxx</Text>
                        </View>
                        <TouchableOpacity style={styles.inviteBtn}>
                            <Text style={styles.inviteText}>دعوة</Text>
                        </TouchableOpacity>
                    </View>
                </View>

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
    searchContainer: {
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: colors.slate100,
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.slate100,
        paddingHorizontal: 16,
        height: 48,
        borderRadius: layout.borderRadius.lg,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontFamily: fonts.cairoMedium,
        fontSize: 14,
        color: colors.slate900,
        textAlign: 'right',
    },
    scrollContent: {
        padding: 16,
    },
    sectionTitle: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate600,
        marginBottom: 16,
    },
    contactsList: {
        gap: 2,
        backgroundColor: '#fff',
        borderRadius: layout.borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.slate100,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: colors.slate50,
        gap: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    avatarPlaceholder: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.slate300,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarLetter: {
        fontFamily: fonts.cairoBold,
        fontSize: 20,
        color: '#fff',
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontFamily: fonts.cairoBold,
        fontSize: 16,
        color: colors.slate900,
    },
    contactPhone: {
        fontFamily: fonts.cairo,
        fontSize: 12,
        color: colors.slate500,
    },
    trustedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 16,
        gap: 4,
    },
    trustedText: {
        fontFamily: fonts.cairoMedium,
        fontSize: 10,
        color: '#fff',
    },
    inviteBtn: {
        backgroundColor: 'rgba(14, 160, 62, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    inviteText: {
        fontFamily: fonts.cairoBold,
        fontSize: 12,
        color: colors.primary,
    },
});
