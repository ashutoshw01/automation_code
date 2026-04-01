import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { useAppContext } from '../../context/AppContext';
import { AlertTriangle, CheckCircle, ChevronLeft, ChevronRight, Calendar } from 'lucide-react-native';

const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

const startOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay(); // 0 (Sun) - 6 (Sat)
    const diff = (day + 6) % 7; // make Monday the first day
    d.setDate(d.getDate() - diff);
    d.setHours(0, 0, 0, 0);
    return d;
};

const getISOWeek = (date: Date) => {
    const tmp = new Date(date.getTime());
    tmp.setHours(0, 0, 0, 0);
    // Thursday in current week decides the year.
    tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
    const week1 = new Date(tmp.getFullYear(), 0, 4);
    return (
        1 +
        Math.round(
            ((tmp.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7,
        )
    );
};

const formatWeekLabel = (weekStart: Date) => {
    const weekEnd = addDays(weekStart, 6);
    const weekNumber = getISOWeek(weekStart);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const startDay = weekStart.getDate().toString().padStart(2, '0');
    const startMonth = monthNames[weekStart.getMonth()];

    const endDay = weekEnd.getDate().toString().padStart(2, '0');
    const endMonth = monthNames[weekEnd.getMonth()];
    const endYear = weekEnd.getFullYear();

    const rangeLabel = `${startDay} ${startMonth} – ${endDay} ${endMonth} ${endYear}`;

    return {
        weekNumber,
        rangeLabel,
    };
};

export default function WeeklyTimesheetScreen() {
    const { attendance, status } = useAppContext();

    const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => startOfWeek(new Date()));
    const { weekNumber, rangeLabel } = useMemo(
        () => formatWeekLabel(currentWeekStart),
        [currentWeekStart],
    );

    const days: (keyof typeof attendance)[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const totalHours = Object.values(attendance).reduce((a, b) => a + b, 0);
    const isBelowStandard = totalHours < 40;

    return (
        <View style={styles.shell}>
            <View style={styles.sidebar}>
                <Text style={styles.sidebarLogo}>Inceptive</Text>

                <View style={styles.sidebarGroup}>
                    <Text style={styles.sidebarSectionLabel}>Track</Text>
                    <View style={styles.sidebarItemActive}>
                        <Text style={styles.sidebarItemTextActive}>Timesheet</Text>
                    </View>
                    <View style={styles.sidebarItem}>
                        <Text style={styles.sidebarItemText}>Attendance</Text>
                    </View>
                </View>

                <View style={styles.sidebarGroup}>
                    <Text style={styles.sidebarSectionLabel}>Projects</Text>
                    <View style={styles.sidebarItem}>
                        <Text style={styles.sidebarItemText}>Projects</Text>
                    </View>
                    <View style={styles.sidebarItem}>
                        <Text style={styles.sidebarItemText}>Reports</Text>
                    </View>
                </View>

                <View style={styles.sidebarSpacer} />

                <View style={styles.sidebarGroup}>
                    <Text style={styles.sidebarSectionLabel}>Account</Text>
                    <View style={styles.sidebarItem}>
                        <Text style={styles.sidebarItemText}>Profile</Text>
                    </View>
                </View>
            </View>

            <View style={styles.mainArea}>
                <View style={styles.topBar}>
                    <Text style={styles.topBarTitle}>Weekly timesheet</Text>
                    <View style={styles.topBarRight}>
                        <View style={styles.topBarUser}>
                            <View style={styles.userAvatar}>
                                <Text style={styles.userAvatarText}>A</Text>
                            </View>
                            <Text style={styles.userName}>Employee</Text>
                        </View>
                    </View>
                </View>

                <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <View style={styles.headerTopRow}>
                            <Text style={styles.title}>Weekly Timesheet</Text>
                            <View style={styles.headerActions}>
                                <View style={styles.calendarButton}>
                                    <Calendar size={16} color={Colors.text} />
                                </View>
                            </View>
                        </View>

                        <View style={styles.weekRow}>
                            <View style={styles.weekNavButton}>
                                <ChevronLeft
                                    size={18}
                                    color={Colors.text}
                                    onPress={() => setCurrentWeekStart((prev) => addDays(prev, -7))}
                                />
                            </View>

                            <View style={styles.weekInfo}>
                                <Text style={styles.weekLabel}>{`Week ${weekNumber}`}</Text>
                                <Text style={styles.weekRange}>{rangeLabel}</Text>
                            </View>

                            <View style={styles.weekNavButton}>
                                <ChevronRight
                                    size={18}
                                    color={Colors.text}
                                    onPress={() => setCurrentWeekStart((prev) => addDays(prev, 7))}
                                />
                            </View>
                        </View>

                        <Text style={styles.subtitle}>Review your hours summary for the selected week.</Text>
                    </View>

                    <CustomCard style={styles.tableCard}>
                        <View style={styles.tableHead}>
                            <Text style={[styles.col, styles.colDay, styles.headText]}>Day</Text>
                            <Text style={[styles.col, styles.colHours, styles.headText]}>Hours</Text>
                            <Text style={[styles.col, styles.colStatus, styles.headText]}>Status</Text>
                        </View>

                        {days.map((day) => (
                            <View key={day} style={styles.tableRow}>
                                <Text style={[styles.col, styles.colDay, styles.rowText]}>
                                    {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                                </Text>
                                <Text style={[styles.col, styles.colHours, styles.rowHours]}>{attendance[day]}h</Text>
                                <View style={[styles.col, styles.colStatus]}>
                                    <View
                                        style={[
                                            styles.dot,
                                            { backgroundColor: attendance[day] > 0 ? Colors.success : Colors.error },
                                        ]}
                                    />
                                    <Text style={styles.statusText}>
                                        {attendance[day] > 0 ? 'Worked' : 'Absent'}
                                    </Text>
                                </View>
                            </View>
                        ))}

                        <View style={styles.footer}>
                            <Text style={styles.totalLabel}>Total Weekly Hours</Text>
                            <Text style={[styles.totalValue, isBelowStandard && { color: Colors.error }]}>
                                {totalHours} / 40h
                            </Text>
                        </View>
                    </CustomCard>

                    {isBelowStandard && (
                        <View
                            style={[
                                styles.alert,
                                { backgroundColor: Colors.error + '10', borderColor: Colors.error + '20' },
                            ]}
                        >
                            <AlertTriangle size={20} color={Colors.error} />
                            <Text style={[styles.alertText, { color: Colors.error }]}>
                                Warning: You are {40 - totalHours} hours short of the 40-hour standard week.
                            </Text>
                        </View>
                    )}

                    {totalHours >= 40 && (
                        <View
                            style={[
                                styles.alert,
                                { backgroundColor: Colors.success + '10', borderColor: Colors.success + '20' },
                            ]}
                        >
                            <CheckCircle size={20} color={Colors.success} />
                            <Text style={[styles.alertText, { color: Colors.success }]}>
                                Great job! You have completed the standard 40-hour week.
                            </Text>
                        </View>
                    )}

                    <CustomCard style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Current Week Status</Text>
                        <View style={styles.statusRow}>
                            <Text style={styles.statusLabel}>Submission Status:</Text>
                            <Text
                                style={[
                                    styles.statusVal,
                                    { color: status === 'Idle' ? Colors.warning : Colors.success },
                                ]}
                            >
                                {status}
                            </Text>
                        </View>
                    </CustomCard>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    shell: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: Colors.background,
    },
    sidebar: {
        width: 220,
        paddingVertical: Spacing.lg,
        paddingHorizontal: Spacing.md,
        borderRightWidth: 1,
        borderRightColor: Colors.border,
        backgroundColor: Colors.card,
    },
    sidebarLogo: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.primary,
        marginBottom: Spacing.lg,
    },
    sidebarGroup: {
        marginBottom: Spacing.lg,
    },
    sidebarSectionLabel: {
        fontSize: 11,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        color: Colors.textLight,
        marginBottom: 6,
    },
    sidebarItem: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 6,
        marginBottom: 2,
    },
    sidebarItemActive: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 6,
        marginBottom: 2,
        backgroundColor: Colors.primary + '12',
    },
    sidebarItemText: {
        fontSize: 13,
        color: Colors.text,
    },
    sidebarItemTextActive: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.primary,
    },
    sidebarSpacer: {
        flex: 1,
    },
    mainArea: {
        flex: 1,
    },
    topBar: {
        height: 56,
        paddingHorizontal: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        backgroundColor: Colors.card,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    topBarTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    topBarRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    topBarUser: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    userAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.primary + '30',
        alignItems: 'center',
        justifyContent: 'center',
    },
    userAvatarText: {
        fontSize: 13,
        fontWeight: '700',
        color: Colors.primary,
    },
    userName: {
        fontSize: 13,
        color: Colors.text,
    },
    container: { flex: 1 },
    scrollContent: { padding: Spacing.lg },
    header: { marginBottom: 20 },
    headerTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    calendarButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.card,
    },
    title: { fontSize: 24, fontWeight: 'bold', color: Colors.primary },
    weekRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 4,
        marginBottom: 4,
    },
    weekNavButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.card,
    },
    weekInfo: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    weekLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
    },
    weekRange: {
        fontSize: 12,
        color: Colors.textLight,
        marginTop: 2,
    },
    subtitle: { fontSize: 14, color: Colors.textLight, marginTop: 4 },
    tableCard: { padding: 0, overflow: 'hidden' },
    tableHead: { flexDirection: 'row', backgroundColor: Colors.primary + '08', padding: 16 },
    headText: { fontWeight: '700', color: Colors.primary, fontSize: 14 },
    tableRow: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.border, alignItems: 'center' },
    col: { flex: 1 },
    colDay: { flex: 0.8 },
    colHours: { flex: 1, textAlign: 'center' },
    colStatus: { flex: 1.2, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
    rowText: { color: Colors.text, fontWeight: '600' },
    rowHours: { color: Colors.text, textAlign: 'center', fontWeight: '500' },
    statusText: { fontSize: 12, color: Colors.textLight, marginLeft: 6 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    footer: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: Colors.card },
    totalLabel: { fontWeight: '700', color: Colors.text },
    totalValue: { fontWeight: '800', color: Colors.success, fontSize: 16 },
    alert: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, marginTop: 16, borderWidth: 1 },
    alertText: { fontSize: 13, fontWeight: '600', flex: 1 },
    summaryCard: { marginTop: 16, padding: 16 },
    summaryTitle: { fontSize: 16, fontWeight: '700', color: Colors.primary, marginBottom: 12 },
    statusRow: { flexDirection: 'row', justifyContent: 'space-between' },
    statusLabel: { color: Colors.textLight },
    statusVal: { fontWeight: '700' }
});
