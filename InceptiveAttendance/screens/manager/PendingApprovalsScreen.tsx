import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { CustomButton } from '../../components/CustomButton';
import { useAppContext } from '../../context/AppContext';
import { Clock, User } from 'lucide-react-native';

export default function PendingApprovalsScreen() {
    const { submissions, approveSubmission, rejectSubmission } = useAppContext();
    const pending = submissions.filter(s => s.status === 'Pending');

    const handleApprove = (id: string, name: string) => {
        Alert.alert('Approve', `Approve timesheet for ${name}?`, [
            { text: 'Cancel' },
            { text: 'Approve', onPress: () => approveSubmission(id) }
        ]);
    };

    const handleReject = (id: string, name: string) => {
        Alert.alert('Reject', `Reject timesheet for ${name}?`, [
            { text: 'Cancel' },
            { text: 'Reject', style: 'destructive', onPress: () => rejectSubmission(id) }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Pending Approvals</Text>
                <Text style={styles.subtitle}>{pending.length} submissions awaiting review</Text>
            </View>

            <FlatList
                data={pending}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <CustomCard style={styles.itemCard}>
                        <View style={styles.itemHeader}>
                            <View style={styles.userInfo}>
                                <View style={styles.userIcon}>
                                    <User size={18} color={Colors.primary} />
                                </View>
                                <View>
                                    <Text style={styles.userName}>{item.employeeName}</Text>
                                    <Text style={styles.userId}>{item.employeeId} • {item.week}</Text>
                                </View>
                            </View>
                            <View style={styles.hoursBadge}>
                                <Clock size={14} color={Colors.accent} />
                                <Text style={styles.hoursText}>{item.totalHours}h</Text>
                            </View>
                        </View>

                        <View style={styles.actions}>
                            <CustomButton
                                title="Reject"
                                variant="outline"
                                onPress={() => handleReject(item.id, item.employeeName)}
                                style={styles.actionBtn}
                                textStyle={{ color: Colors.error }}
                            />
                            <CustomButton
                                title="Approve"
                                onPress={() => handleApprove(item.id, item.employeeName)}
                                style={[styles.actionBtn, { backgroundColor: Colors.success }]}
                            />
                        </View>
                    </CustomCard>
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No pending approvals today.</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        padding: Spacing.md,
        paddingBottom: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textLight,
        marginTop: 4,
    },
    list: {
        padding: Spacing.md,
    },
    itemCard: {
        padding: 16,
        marginBottom: 16,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    userInfo: {
        flexDirection: 'row',
        gap: 12,
    },
    userIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
    },
    userName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    userId: {
        fontSize: 12,
        color: Colors.textLight,
    },
    hoursBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.accent + '15',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    hoursText: {
        fontSize: 13,
        fontWeight: '700',
        color: Colors.accent,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
    },
    empty: {
        marginTop: 100,
        alignItems: 'center',
    },
    emptyText: {
        color: Colors.textLight,
        fontSize: 16,
    }
});
