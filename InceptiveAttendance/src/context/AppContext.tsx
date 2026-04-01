import React, { createContext, useContext, useState } from 'react';

interface AttendanceRecord {
    monday: number;
    tuesday: number;
    wednesday: number;
    thursday: number;
    friday: number;
}

interface TimesheetSubmission {
    id: string;
    employeeName: string;
    employeeId: string;
    totalHours: number;
    week: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    date: string;
}

interface AppContextType {
    attendance: AttendanceRecord;
    updateAttendance: (day: keyof AttendanceRecord, hours: number) => void;
    status: 'Idle' | 'Pending Approval' | 'Approved';
    submitTimesheet: () => void;
    submissions: TimesheetSubmission[];
    approveSubmission: (id: string) => void;
    rejectSubmission: (id: string) => void;
    resetAppState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [status, setStatus] = useState<'Idle' | 'Pending Approval' | 'Approved'>('Idle');
    const [attendance, setAttendance] = useState<AttendanceRecord>({
        monday: 8, tuesday: 8, wednesday: 8, thursday: 8, friday: 8,
    });

    const [submissions, setSubmissions] = useState<TimesheetSubmission[]>([
        {
            id: '1',
            employeeName: 'Ashutosh Sharma',
            employeeId: 'EMP001',
            totalHours: 40,
            week: 'Feb 16 - Feb 20',
            status: 'Pending',
            date: '2026-02-18'
        }
    ]);

    const updateAttendance = (day: keyof AttendanceRecord, hours: number) => {
        setAttendance(prev => ({ ...prev, [day]: Math.min(hours, 8) }));
    };

    const submitTimesheet = () => {
        setStatus('Pending Approval');
        const total = Object.values(attendance).reduce((a, b) => a + b, 0);
        const newSubmission: TimesheetSubmission = {
            id: Date.now().toString(),
            employeeName: 'Ashutosh Sharma',
            employeeId: 'EMP001',
            totalHours: total,
            week: 'Current Week',
            status: 'Pending',
            date: new Date().toISOString().split('T')[0]
        };
        setSubmissions(prev => [newSubmission, ...prev]);
    };

    const approveSubmission = (id: string) => {
        setSubmissions(prev =>
            prev.map(s => s.id === id ? { ...s, status: 'Approved' } : s)
        );
    };

    const rejectSubmission = (id: string) => {
        setSubmissions(prev =>
            prev.map(s => s.id === id ? { ...s, status: 'Rejected' } : s)
        );
    };

    const resetAppState = () => {
        setStatus('Idle');
        setAttendance({ monday: 8, tuesday: 8, wednesday: 8, thursday: 8, friday: 8 });
    };

    return (
        <AppContext.Provider value={{
            attendance, updateAttendance, status, submitTimesheet,
            submissions, approveSubmission, rejectSubmission, resetAppState
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useAppContext must be used within AppProvider');
    return context;
};
