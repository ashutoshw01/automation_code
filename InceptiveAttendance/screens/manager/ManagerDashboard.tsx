import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { useAppContext } from '../../context/AppContext';
import { Users, FileCheck, ClipboardList, TrendingUp } from 'lucide-react-native';

export default function ManagerDashboard() {
    const { submissions } = useAppContext();

    const pendingCount = submissions.filter(s => s.status === 'Pending').length;
    const approvedCount = submissions.filter(s => s.status === 'Approved').length;

    const stats = [
        {
            title: 'Total Employees',
            value: '24',
            subtitle: 'Active Members',
            icon: <Users color={Colors.primary} size={24} />,
            color: Colors.primary
        },
        {
            title: 'Pending Approvals',
            value: pendingCount.toString(),
            subtitle: 'Needs Action',
            icon: <ClipboardList color={Colors.warning} size={24} />,
            color: Colors.warning
        },
        {
            title: 'Approved Today',
            value: approvedCount.toString(),
            subtitle: 'This Week',
            icon: <FileCheck color={Colors.success} size={24} />,
            color: Colors.success
        },
        {
            title: 'Team Compliance',
            value: '92%',
            subtitle: 'Submission Rate',
            icon: <TrendingUp color={Colors.accent} size={24} />,
            color: Colors.accent
        }
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
                <Text style={styles.greeting}>Management Portal</Text>
                <Text style={styles.name}>System Overview</Text>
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
                <Text style={styles.sectionTitle}>Recent Activity</Text>
            </View>

            <CustomCard style={styles.activityCard}>
                <Text style={styles.activityText}>Weekly submission cycle is in progress.</Text>
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar} />
                    <View style={[styles.progressFill, { width: '70%' }]} />
                </View>
                <Text style={styles.progressLabel}>18 of 24 employees submitted</Text>
            </CustomCard>
        </ScrollView>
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
    activityText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 15,
    },
    progressContainer: {
        height: 8,
        backgroundColor: Colors.background,
        borderRadius: 4,
        position: 'relative',
        marginBottom: 8,
    },
    progressBar: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Colors.border,
        borderRadius: 4,
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.accent,
        borderRadius: 4,
    },
    progressLabel: {
        fontSize: 12,
        color: Colors.textLight,
    }
});
