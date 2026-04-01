import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomCard } from '../../components/CustomCard';
import { CustomButton } from '../../components/CustomButton';
import { useAppContext } from '../../context/AppContext';
import { Check, Clock } from 'lucide-react-native';

export default function MarkAttendanceScreen() {
    const { attendance, updateAttendance, status } = useAppContext();

    const days: (keyof typeof attendance)[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

    const handleHoursChange = (day: keyof typeof attendance, text: string) => {
        const hours = parseInt(text) || 0;
        if (hours > 8) {
            Alert.alert('Invalid Input', 'Standard working hours cannot exceed 8 hours per day.');
            updateAttendance(day, 8);
        } else {
            updateAttendance(day, hours);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
                <Text style={styles.title}>Mark Attendance</Text>
                <Text style={styles.subtitle}>Fill in your working hours for the current week.</Text>
            </View>

            {days.map((day) => (
                <CustomCard key={day} style={styles.dayCard}>
                    <View style={styles.cardHeader}>
                        <View style={styles.dayBadge}>
                            <Text style={styles.dayText}>{day.charAt(0).toUpperCase() + day.slice(1)}</Text>
                        </View>
                        {attendance[day] === 8 && (
                            <View style={styles.presentBadge}>
                                <Check size={14} color={Colors.success} />
                                <Text style={styles.presentText}>Present</Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.inputRow}>
                        <View style={styles.inputContainer}>
                            <Clock size={18} color={Colors.textLight} />
                            <TextInput
                                style={styles.input}
                                value={attendance[day].toString()}
                                onChangeText={(text) => handleHoursChange(day, text)}
                                keyboardType="numeric"
                                maxLength={1}
                                editable={status === 'Idle'}
                            />
                            <Text style={styles.unit}>Hours</Text>
                        </View>

                        <View style={styles.quickButtons}>
                            <TouchableOpacity
                                style={[styles.quickBtn, attendance[day] === 8 && styles.quickBtnActive]}
                                onPress={() => updateAttendance(day, 8)}
                                disabled={status !== 'Idle'}
                            >
                                <Text style={[styles.quickBtnText, attendance[day] === 8 && styles.quickBtnTextActive]}>Full Day</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.quickBtn, attendance[day] === 0 && styles.quickBtnActive]}
                                onPress={() => updateAttendance(day, 0)}
                                disabled={status !== 'Idle'}
                            >
                                <Text style={[styles.quickBtnText, attendance[day] === 0 && styles.quickBtnTextActive]}>Off</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </CustomCard>
            ))}

            {status !== 'Idle' && (
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>Timesheet has been submitted. Corrections are disabled.</Text>
                </View>
            )}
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
        marginBottom: 20,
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
    dayCard: {
        padding: 16,
        marginBottom: 12,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    dayBadge: {
        backgroundColor: Colors.primary + '10',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 8,
    },
    dayText: {
        color: Colors.primary,
        fontWeight: '700',
        textTransform: 'capitalize',
    },
    presentBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    presentText: {
        color: Colors.success,
        fontSize: 12,
        fontWeight: '600',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        flex: 1,
        marginRight: 12,
    },
    input: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginHorizontal: 8,
        width: 30,
        textAlign: 'center',
    },
    unit: {
        color: Colors.textLight,
        fontSize: 14,
    },
    quickButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    quickBtn: {
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    quickBtnActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    quickBtnText: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text,
    },
    quickBtnTextActive: {
        color: '#FFF',
    },
    infoBox: {
        marginTop: 10,
        padding: 16,
        backgroundColor: Colors.primary + '10',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.primary + '30',
    },
    infoText: {
        color: Colors.primary,
        fontSize: 13,
        textAlign: 'center',
        fontWeight: '500',
    }
});
