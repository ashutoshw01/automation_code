import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { CustomButton } from '../../components/CustomButton';
import { useAppContext } from '../../context/AppContext';
import { Send, CheckCircle2 } from 'lucide-react-native';

export default function SubmitTimesheetScreen() {
    const { attendance, status, submitTimesheet } = useAppContext();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const totalHours = Object.values(attendance).reduce((a, b) => a + b, 0);

    const handleSubmit = () => {
        if (totalHours === 0) {
            Alert.alert('Empty Timesheet', 'You cannot submit an empty timesheet.');
            return;
        }

        Alert.alert(
            'Submit Timesheet',
            `Are you sure you want to submit your weekly timesheet with ${totalHours} hours?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Submit',
                    onPress: () => {
                        setIsSubmitting(true);
                        setTimeout(() => {
                            submitTimesheet();
                            setIsSubmitting(false);
                        }, 1000);
                    }
                },
            ]
        );
    };

    if (status !== 'Idle') {
        return (
            <View style={styles.container}>
                <View style={styles.successContainer}>
                    <CheckCircle2 size={80} color={Colors.success} />
                    <Text style={styles.successTitle}>Submitted Successfully!</Text>
                    <Text style={styles.successSubtitle}>
                        Your timesheet is now {status.toLowerCase()}. You will be notified once a manager reviews it.
                    </Text>
                    <CustomCard style={styles.summaryBox}>
                        <Text style={styles.summaryText}>Total Hours: {totalHours}h</Text>
                        <Text style={styles.summaryText}>Week: current Week</Text>
                        <Text style={styles.summaryText}>Status: {status}</Text>
                    </CustomCard>
                </View>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
                <Text style={styles.title}>Submit Timesheet</Text>
                <Text style={styles.subtitle}>Finalize and send your hours to your manager.</Text>
            </View>

            <CustomCard style={styles.summaryCard}>
                <Text style={styles.cardTitle}>Submission Summary</Text>

                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Employee Name</Text>
                    <Text style={styles.detailValue}>Inceptive Employee</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Employee ID</Text>
                    <Text style={styles.detailValue}>EMP001</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Period</Text>
                    <Text style={styles.detailValue}>Feb 16 - Feb 20, 2026</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.detailRow}>
                    <Text style={styles.totalLabel}>Total Hours Worked</Text>
                    <Text style={styles.totalValue}>{totalHours} Hours</Text>
                </View>
            </CustomCard>

            <View style={styles.instructionBox}>
                <Text style={styles.instructionTitle}>Declaration</Text>
                <Text style={styles.instructionText}>
                    By submitting, I confirm that the hours entered above accurately represent my work for this week.
                </Text>
            </View>

            <CustomButton
                title={isSubmitting ? "Submitting..." : "Submit for Approval"}
                onPress={handleSubmit}
                disabled={isSubmitting}
                style={styles.submitBtn}
            />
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
    summaryCard: {
        padding: 24,
        marginBottom: 20,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.primary,
        marginBottom: 20,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    detailLabel: {
        color: Colors.textLight,
        fontSize: 14,
    },
    detailValue: {
        color: Colors.text,
        fontWeight: '600',
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 16,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.primary,
    },
    totalValue: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.accent,
    },
    instructionBox: {
        paddingHorizontal: 8,
        marginBottom: 30,
    },
    instructionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 4,
    },
    instructionText: {
        fontSize: 13,
        color: Colors.textLight,
        lineHeight: 18,
    },
    submitBtn: {
        height: 56,
    },
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.primary,
        marginTop: 20,
    },
    successSubtitle: {
        fontSize: 15,
        color: Colors.textLight,
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 22,
    },
    summaryBox: {
        marginTop: 30,
        width: '100%',
        backgroundColor: Colors.primary + '05',
        borderWidth: 1,
        borderColor: Colors.border,
        padding: 20,
    },
    summaryText: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '600',
        marginBottom: 8,
    }
});
