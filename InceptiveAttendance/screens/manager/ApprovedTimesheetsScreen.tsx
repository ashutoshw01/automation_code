import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { useAppContext } from '../../context/AppContext';
import { CheckCircle, User } from 'lucide-react-native';

export default function ApprovedTimesheetsScreen() {
    const { submissions } = useAppContext();
    const approved = submissions.filter(s => s.status === 'Approved');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Approved Timesheets</Text>
                <Text style={styles.subtitle}>History of verified submissions</Text>
            </View>

            <FlatList
                data={approved}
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
                            <View style={styles.statusBadge}>
                                <CheckCircle size={14} color={Colors.success} />
                                <Text style={styles.statusText}>Approved</Text>
                            </View>
                        </View>
                        <View style={styles.footer}>
                            <Text style={styles.hoursLabel}>Total Hours: <Text style={styles.hoursVal}>{item.totalHours}h</Text></Text>
                            <Text style={styles.dateText}>Approved on Feb 23</Text>
                        </View>
                    </CustomCard>
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No approved timesheets yet.</Text>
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
        marginBottom: 12,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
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
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.success + '10',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        color: Colors.success,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        paddingTop: 12,
        marginTop: 4,
    },
    hoursLabel: {
        fontSize: 13,
        color: Colors.textLight,
    },
    hoursVal: {
        color: Colors.text,
        fontWeight: '700',
    },
    dateText: {
        fontSize: 11,
        color: Colors.textLight,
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
