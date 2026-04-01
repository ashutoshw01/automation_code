import React, { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'employee' | 'manager' | null;
type Status = 'Idle' | 'Pending Approval' | 'Approved';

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
}

interface AppContextType {
    role: Role;
    setRole: (role: Role) => void;
    attendance: AttendanceRecord;
    updateAttendance: (day: keyof AttendanceRecord, hours: number) => void;
    status: Status;
    submitTimesheet: () => void;
    submissions: TimesheetSubmission[];
    approveSubmission: (id: string) => void;
    rejectSubmission: (id: string) => void;
    resetState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [role, setRole] = useState<Role>(null);
    const [status, setStatus] = useState<Status>('Idle');
    const [attendance, setAttendance] = useState<AttendanceRecord>({
        monday: 8,
        tuesday: 8,
        wednesday: 8,
        thursday: 8,
        friday: 8,
    });

    const [submissions, setSubmissions] = useState<TimesheetSubmission[]>([
        {
            id: '1',
            employeeName: 'Ashutosh Sharma',
            employeeId: 'EMP001',
            totalHours: 40,
            week: 'Feb 16 - Feb 20',
            status: 'Pending',
        },
        {
            id: '2',
            employeeName: 'John Doe',
            employeeId: 'EMP002',
            totalHours: 38,
            week: 'Feb 16 - Feb 20',
            status: 'Pending',
        }
    ]);

    const updateAttendance = (day: keyof AttendanceRecord, hours: number) => {
        setAttendance(prev => ({ ...prev, [day]: Math.min(hours, 8) }));
    };

    const submitTimesheet = () => {
        setStatus('Pending Approval');
        // In a real app, this would push to the submissions list for managers
        const total = Object.values(attendance).reduce((a, b) => a + b, 0);
        const newSubmission: TimesheetSubmission = {
            id: Date.now().toString(),
            employeeName: 'Inceptive Employee',
            employeeId: 'EMP999',
            totalHours: total,
            week: 'Current Week',
            status: 'Pending',
        };
        setSubmissions(prev => [newSubmission, ...prev]);
    };

    const approveSubmission = (id: string) => {
        setSubmissions(prev =>
            prev.map(s => s.id === id ? { ...s, status: 'Approved' } : s)
        );
        // If it's the current user's submission, update their status
        if (id.length > 5) { // mock check for the newly added one
            setStatus('Approved');
        }
    };

    const rejectSubmission = (id: string) => {
        setSubmissions(prev =>
            prev.map(s => s.id === id ? { ...s, status: 'Rejected' } : s)
        );
    };

    const resetState = () => {
        setRole(null);
        setStatus('Idle');
        setAttendance({
            monday: 8,
            tuesday: 8,
            wednesday: 8,
            thursday: 8,
            friday: 8,
        });
    };

    return (
        <AppContext.Provider value={{
            role, setRole, attendance, updateAttendance, status, submitTimesheet,
            submissions, approveSubmission, rejectSubmission, resetState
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
