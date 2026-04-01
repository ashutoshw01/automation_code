import { Tabs } from 'expo-router';
import { Colors } from '../../src/constants/Colors';
import { LayoutDashboard, CalendarClock, ClipboardList, Send, UserCircle } from 'lucide-react-native';

export default function EmployeeLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.textLight,
            tabBarStyle: { borderTopWidth: 1, borderTopColor: Colors.border, height: 60, paddingBottom: 8, paddingTop: 8 },
            headerStyle: { backgroundColor: Colors.card },
            headerTitleStyle: { fontWeight: 'bold', color: Colors.primary },
        }}>
            <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} /> }} />
            <Tabs.Screen name="mark" options={{ title: 'Attendance', tabBarIcon: ({ color }) => <CalendarClock size={24} color={color} /> }} />
            <Tabs.Screen name="timesheet" options={{ title: 'Timesheet', tabBarIcon: ({ color }) => <ClipboardList size={24} color={color} /> }} />
            <Tabs.Screen name="submit" options={{ title: 'Submit', tabBarIcon: ({ color }) => <Send size={24} color={color} /> }} />
            <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <UserCircle size={24} color={color} /> }} />
        </Tabs>
    );
}
