import { Tabs } from 'expo-router';
import { Colors } from '../../src/constants/Colors';
import { LayoutDashboard, ClipboardCheck, History, Users, UserCircle } from 'lucide-react-native';

export default function ManagerLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.textLight,
            tabBarStyle: { borderTopWidth: 1, borderTopColor: Colors.border, height: 60, paddingBottom: 8, paddingTop: 8 },
            headerStyle: { backgroundColor: Colors.card },
            headerTitleStyle: { fontWeight: 'bold', color: Colors.primary },
        }}>
            <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} /> }} />
            <Tabs.Screen name="pending" options={{ title: 'Approvals', tabBarIcon: ({ color }) => <ClipboardCheck size={24} color={color} /> }} />
            <Tabs.Screen name="approved" options={{ title: 'History', tabBarIcon: ({ color }) => <History size={24} color={color} /> }} />
            <Tabs.Screen name="team" options={{ title: 'Team', tabBarIcon: ({ color }) => <Users size={24} color={color} /> }} />
            <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <UserCircle size={24} color={color} /> }} />
        </Tabs>
    );
}
