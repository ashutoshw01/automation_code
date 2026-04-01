import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { useAppContext } from '../../context/AppContext';
import { useRouter } from 'expo-router';
import { User, LogOut, Shield, MapPin, Building2, ChevronRight } from 'lucide-react-native';
import { CustomCard } from '../../components/CustomCard';

export default function ProfileScreen() {
    const { role, resetState } = useAppContext();
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    onPress: () => {
                        resetState();
                        router.replace('/');
                    }
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <User size={40} color={Colors.card} />
                    </View>
                    <Text style={styles.userName}>{role === 'employee' ? 'Ashutosh Sharma' : 'Manager Admin'}</Text>
                    <Text style={styles.userRole}>{role === 'employee' ? 'Senior Developer' : 'HR Manager'}</Text>
                </View>

                <CustomCard style={styles.infoCard}>
                    <MenuItem icon={<Building2 size={20} color={Colors.primary} />} label="Department" value="Product Engineering" />
                    <View style={styles.divider} />
                    <MenuItem icon={<Shield size={20} color={Colors.primary} />} label="Employee ID" value={role === 'employee' ? 'EMP001' : 'MGR001'} />
                    <View style={styles.divider} />
                    <MenuItem icon={<MapPin size={20} color={Colors.primary} />} label="Location" value="Indore, India" />
                </CustomCard>

                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <LogOut size={20} color={Colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.version}>App Version 1.0.0 (Stable)</Text>
                    <Text style={styles.footerText}>© 2026 Inceptive Technologies</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const MenuItem = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
    <View style={styles.menuItem}>
        <View style={styles.menuLeft}>
            {icon}
            <Text style={styles.menuLabel}>{label}</Text>
        </View>
        <View style={styles.menuRight}>
            <Text style={styles.menuValue}>{value}</Text>
            <ChevronRight size={16} color={Colors.textLight} />
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        padding: Spacing.md,
    },
    profileHeader: {
        alignItems: 'center',
        marginVertical: 40,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
    },
    userRole: {
        fontSize: 16,
        color: Colors.textLight,
        marginTop: 4,
    },
    infoCard: {
        marginTop: 20,
        padding: 8,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    menuLabel: {
        fontSize: 15,
        color: Colors.text,
        fontWeight: '500',
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    menuValue: {
        fontSize: 14,
        color: Colors.textLight,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginHorizontal: 16,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginTop: 40,
        padding: 16,
        borderRadius: 12,
        backgroundColor: Colors.error + '10',
    },
    logoutText: {
        color: Colors.error,
        fontWeight: '700',
        fontSize: 16,
    },
    footer: {
        marginTop: 'auto',
        alignItems: 'center',
        paddingBottom: 20,
    },
    version: {
        fontSize: 12,
        color: Colors.textLight,
    },
    footerText: {
        fontSize: 12,
        color: Colors.textLight,
        marginTop: 4,
    }
});
