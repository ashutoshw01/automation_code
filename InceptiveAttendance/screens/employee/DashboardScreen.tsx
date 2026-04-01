import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { useAppContext } from '../../context/AppContext';
import { Clock, CheckCircle2, AlertCircle, Calendar } from 'lucide-react-native';

export default function EmployeeDashboard() {
    const { attendance, status } = useAppContext();

    const totalHours = Object.values(attendance).reduce((a, b) => a + b, 0);
    const daysMarked = Object.values(attendance).filter(h => h > 0).length;

    const stats = [
        {
            title: 'Total Hours',
            value: `${totalHours}h`,
            subtitle: 'This Week',
            icon: <Clock color={Colors.accent} size={24} />,
            color: Colors.accent
        },
        {
            title: 'Days Marked',
            value: `${daysMarked}/5`,
            subtitle: 'Mon - Fri',
            icon: <Calendar color={Colors.primary} size={24} />,
            color: Colors.primary
        },
        {
            title: 'Submission',
            value: status === 'Idle' ? 'Not Sent' : 'Submitted',
            subtitle: status === 'Idle' ? 'Pending Action' : 'Sent for review',
            icon: status === 'Idle' ? <AlertCircle color={Colors.warning} size={24} /> : <CheckCircle2 color={Colors.success} size={24} />,
            color: status === 'Idle' ? Colors.warning : Colors.success
        },
        {
            title: 'Last Status',
            value: status,
            subtitle: 'Internal Update',
            icon: <CheckCircle2 color={Colors.success} size={24} />,
            color: Colors.success
        }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.greeting}>Welcome back,</Text>
                    <Text style={styles.name}>Employee</Text>
                </View>

                <View style={styles.grid}>
                    {stats.map((stat, index) => (
                        <CustomCard key={index} style={styles.statCard}>
                            <View style={[styles.iconContainer, { backgroundColor: stat.color + '15' }]}>
                                {stat.icon}
                            </View>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <Text style={styles.statTitle}>{stat.title}</Text>
                            <Text style={styles.statSubtitle}>{stat.subtitle}</Text>
                        </CustomCard>
                    ))}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Weekly Activity</Text>
                </View>

                <CustomCard style={styles.activityCard}>
                    <View style={styles.row}>
                        <Text style={styles.activityLabel}>Status</Text>
                        <View style={[styles.badge, { backgroundColor: status === 'Idle' ? Colors.warning + '20' : Colors.success + '20' }]}>
                            <Text style={[styles.badgeText, { color: status === 'Idle' ? Colors.warning : Colors.success }]}>{status}</Text>
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.row}>
                        <Text style={styles.activityLabel}>Next Milestone</Text>
                        <Text style={styles.activityValue}>{status === 'Idle' ? 'Submit Timesheet' : 'Wait for Approval'}</Text>
                    </View>
                </CustomCard>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: Spacing.md,
    },
    header: {
        marginBottom: 24,
        marginTop: 10,
    },
    greeting: {
        fontSize: 16,
        color: Colors.textLight,
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statCard: {
        width: '48%',
        padding: 16,
        marginBottom: 16,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
    },
    statTitle: {
        fontSize: 14,
        color: Colors.text,
        marginTop: 4,
        fontWeight: '600',
    },
    statSubtitle: {
        fontSize: 12,
        color: Colors.textLight,
        marginTop: 2,
    },
    sectionHeader: {
        marginTop: 8,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.primary,
    },
    activityCard: {
        padding: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    activityLabel: {
        fontSize: 15,
        color: Colors.text,
        fontWeight: '500',
    },
    activityValue: {
        fontSize: 15,
        color: Colors.textLight,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
    }
});
