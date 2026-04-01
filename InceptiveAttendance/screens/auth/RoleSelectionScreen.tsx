import React from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomButton } from '../../components/CustomButton';
import { useAppContext } from '../../context/AppContext';
import { useRouter } from 'expo-router';
import { Briefcase, UserCircle } from 'lucide-react-native';

export default function RoleSelectionScreen() {
    const { setRole } = useAppContext();
    const router = useRouter();

    const handleRoleSelect = (role: 'employee' | 'manager') => {
        setRole(role);
        if (role === 'employee') {
            router.replace('/(employee)');
        } else {
            router.replace('/(manager)');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.companyName}>Inceptive Technologies</Text>
                    <Text style={styles.subtitle}>Attendance & Timesheet Portal</Text>
                </View>

                <View style={styles.roleContainer}>
                    <Text style={styles.selectionTitle}>Select Your Role</Text>

                    <View style={styles.cardContainer}>
                        <View style={styles.roleCard}>
                            <UserCircle size={48} color={Colors.primary} />
                            <Text style={styles.roleText}>Employee</Text>
                            <Text style={styles.roleDesc}>Mark attendance and submit weekly timesheets</Text>
                            <CustomButton
                                title="Login as Employee"
                                onPress={() => handleRoleSelect('employee')}
                                style={styles.button}
                            />
                        </View>

                        <View style={styles.roleCard}>
                            <Briefcase size={48} color={Colors.accent} />
                            <Text style={styles.roleText}>Manager</Text>
                            <Text style={styles.roleDesc}>Approve timesheets and oversee team progress</Text>
                            <CustomButton
                                title="Login as Manager"
                                onPress={() => handleRoleSelect('manager')}
                                variant="secondary"
                                style={styles.button}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        padding: Spacing.lg,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 60,
    },
    companyName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.primary,
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textLight,
        marginTop: 4,
    },
    roleContainer: {
        width: '100%',
    },
    selectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 24,
        textAlign: 'center',
    },
    cardContainer: {
        gap: 20,
    },
    roleCard: {
        backgroundColor: Colors.card,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
    },
    roleText: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.text,
        marginTop: 12,
    },
    roleDesc: {
        fontSize: 14,
        color: Colors.textLight,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    button: {
        width: '100%',
    },
});
