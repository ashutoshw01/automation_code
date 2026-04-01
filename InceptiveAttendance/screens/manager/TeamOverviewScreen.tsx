import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { User, Mail } from 'lucide-react-native';

const TEAM_DATA = [
    { id: '1', name: 'Ashutosh Sharma', role: 'Sr. Developer', hours: 40, compliance: '100%', status: 'Submitted' },
    { id: '2', name: 'John Doe', role: 'Backend Lead', hours: 38, compliance: '95%', status: 'Submitted' },
    { id: '3', name: 'Emily Watson', role: 'UI Designer', hours: 40, compliance: '100%', status: 'Approved' },
    { id: '4', name: 'Michael Ross', role: 'QA Engineer', hours: 32, compliance: '80%', status: 'Pending' },
    { id: '5', name: 'Sarah Connor', role: 'Project Manager', hours: 40, compliance: '100%', status: 'Approved' },
];

export default function TeamOverviewScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Team Overview</Text>
                <Text style={styles.subtitle}>Weekly performance and compliance summary</Text>
            </View>

            <FlatList
                data={TEAM_DATA}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <CustomCard style={styles.memberCard}>
                        <View style={styles.row}>
                            <View style={styles.avatar}>
                                <User size={20} color={Colors.primary} />
                            </View>
                            <View style={styles.mainInfo}>
                                <Text style={styles.memberName}>{item.name}</Text>
                                <Text style={styles.memberRole}>{item.role}</Text>
                            </View>
                            <View style={styles.stats}>
                                <Text style={styles.hoursVal}>{item.hours}h</Text>
                                <Text style={styles.hoursLabel}>Weekly</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.memberFooter}>
                            <View style={styles.complianceBox}>
                                <Text style={styles.footerLabel}>Compliance</Text>
                                <Text style={[styles.complianceVal, { color: item.hours < 40 ? Colors.error : Colors.success }]}>
                                    {item.compliance}
                                </Text>
                            </View>
                            <View style={styles.statusBox}>
                                <Text style={styles.footerLabel}>Current Status</Text>
                                <Text style={styles.statusVal}>{item.status}</Text>
                            </View>
                        </View>
                    </CustomCard>
                )}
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
    memberCard: {
        padding: 16,
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: Colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainInfo: {
        flex: 1,
        marginLeft: 12,
    },
    memberName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    memberRole: {
        fontSize: 12,
        color: Colors.textLight,
        marginTop: 2,
    },
    stats: {
        alignItems: 'flex-end',
    },
    hoursVal: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.primary,
    },
    hoursLabel: {
        fontSize: 10,
        color: Colors.textLight,
        textTransform: 'uppercase',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginBottom: 12,
    },
    memberFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    footerLabel: {
        fontSize: 10,
        color: Colors.textLight,
        marginBottom: 2,
        textTransform: 'uppercase',
    },
    complianceBox: {
        flex: 1,
    },
    complianceVal: {
        fontWeight: '700',
        fontSize: 14,
    },
    statusBox: {
        flex: 1,
        alignItems: 'flex-end',
    },
    statusVal: {
        fontWeight: '700',
        fontSize: 14,
        color: Colors.text,
    }
});
