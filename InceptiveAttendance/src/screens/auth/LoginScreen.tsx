import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Animated,
    ImageBackground,
} from 'react-native';
import { Colors, Spacing } from '../../constants/Colors';
import { CustomButton } from '../../components/CustomButton';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

export default function LoginScreen() {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [authError, setAuthError] = useState('');
    const [loading, setLoading] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(24)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, [fadeAnim, translateY]);

    const handleLogin = async () => {
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        setEmailError('');
        setPasswordError('');
        setAuthError('');

        let hasError = false;

        if (!trimmedEmail) {
            setEmailError('Email is required');
            hasError = true;
        }
        if (!trimmedPassword) {
            setPasswordError('Password is required');
            hasError = true;
        }

        if (hasError) {
            return;
        }

        setLoading(true);
        try {
            await login(trimmedEmail, trimmedPassword);
            // NavigationGuard will handle role-based redirection
        } catch (err: any) {
            const code = err?.code || err?.message;

            if (code === 'EMAIL_REQUIRED') {
                setEmailError('Email is required');
            } else if (code === 'PASSWORD_REQUIRED') {
                setPasswordError('Password is required');
            } else if (code === 'ONLY_REGISTERED_EMPLOYEES') {
                setAuthError('Only registered employees can login');
            } else if (code === 'UNAUTHORIZED') {
                setAuthError('Unauthorized access');
            } else if (code === 'INVALID_CREDENTIALS') {
                setAuthError('Invalid email or password');
            } else {
                setAuthError('Invalid email or password');
            }
        } finally {
            setLoading(false);
        }
    };

    const normalizedEmail = email.trim();
    const normalizedPassword = password.trim();
    const isFormValid = normalizedEmail.length > 0 && normalizedPassword.length > 0;

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.gradientBackground}>
                <View style={styles.flexFill}>
                    <ImageBackground
                        source={{
                            uri: 'https://images.pexels.com/photos/5380651/pexels-photo-5380651.jpeg?auto=compress&cs=tinysrgb&w=1600',
                        }}
                        style={styles.backgroundImage}
                        imageStyle={styles.backgroundImageInner}
                        blurRadius={18}
                    >
                        <View style={styles.overlay} pointerEvents="none" />
                        <KeyboardAvoidingView
                            style={styles.flexFill}
                            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        >
                            <ScrollView
                                contentContainerStyle={styles.scrollContent}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                            >
                                <Animated.View
                                    style={[
                                        styles.card,
                                        {
                                            opacity: fadeAnim,
                                            transform: [{ translateY }],
                                        },
                                    ]}
                                >
                                    <View style={styles.headerContainer}>
                                        <Text style={styles.logoText}>Inceptive</Text>
                                        <Text style={styles.titleText}>Inceptive Timesheet Portal</Text>
                                        <Text style={styles.subtitleText}>
                                            Secure access for Admin and Employees
                                        </Text>
                                    </View>

                                    <View style={styles.formSection}>
                                        <Text style={styles.label}>Email</Text>
                                        <View style={styles.inputContainer}>
                                            <Mail size={18} color={Colors.textLight} style={styles.inputIcon} />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Enter your work email"
                                                value={email}
                                                onChangeText={setEmail}
                                                keyboardType="email-address"
                                                autoCapitalize="none"
                                                placeholderTextColor={Colors.textLight}
                                            />
                                        </View>
                                        {emailError ? (
                                            <Text style={styles.errorText}>{emailError}</Text>
                                        ) : null}

                                        <Text style={[styles.label, styles.labelSpacing]}>Password</Text>
                                        <View style={styles.inputContainer}>
                                            <Lock size={18} color={Colors.textLight} style={styles.inputIcon} />
                                            <TextInput
                                                style={styles.input}
                                                placeholder="Enter your password"
                                                value={password}
                                                onChangeText={setPassword}
                                                secureTextEntry={!showPassword}
                                                placeholderTextColor={Colors.textLight}
                                            />
                                            <TouchableOpacity
                                                onPress={() => setShowPassword((prev) => !prev)}
                                                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={18} color={Colors.textLight} />
                                                ) : (
                                                    <Eye size={18} color={Colors.textLight} />
                                                )}
                                            </TouchableOpacity>
                                        </View>
                                        {passwordError ? (
                                            <Text style={styles.errorText}>{passwordError}</Text>
                                        ) : null}

                                        <View style={styles.rowBetween}>
                                            <TouchableOpacity
                                                style={styles.rememberMeContainer}
                                                activeOpacity={0.7}
                                                onPress={() => setRememberMe((prev) => !prev)}
                                            >
                                                <View
                                                    style={[
                                                        styles.checkbox,
                                                        rememberMe && styles.checkboxChecked,
                                                    ]}
                                                >
                                                    {rememberMe && <View style={styles.checkboxDot} />}
                                                </View>
                                                <Text style={styles.rememberMeText}>Remember me</Text>
                                            </TouchableOpacity>
                                        </View>

                                        {authError ? (
                                            <Text style={[styles.errorText, styles.authErrorText]}>
                                                {authError}
                                            </Text>
                                        ) : null}

                                        <CustomButton
                                            title={loading ? '' : 'Login'}
                                            onPress={handleLogin}
                                            disabled={loading || !isFormValid}
                                            style={[
                                                styles.loginButton,
                                                (!isFormValid || loading) && styles.loginButtonDisabled,
                                            ]}
                                        >
                                            {loading && <ActivityIndicator color="#ffffff" />}
                                        </CustomButton>
                                    </View>

                                    <Text style={styles.footerText}>
                                        © 2026 Inceptive Technologies • Authorized access only
                                    </Text>
                                </Animated.View>
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </ImageBackground>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#020617',
    },
    gradientBackground: {
        flex: 1,
    },
    flexFill: {
        flex: 1,
    },
    backgroundImage: {
        flex: 1,
    },
    backgroundImageInner: {
        opacity: 0.9,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(15,23,42,0.85)',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.xl,
    },
    card: {
        width: '100%',
        maxWidth: 480,
        borderRadius: 18,
        paddingHorizontal: 24,
        paddingVertical: 28,
        backgroundColor: 'rgba(15,23,42,0.78)',
        borderWidth: 1,
        borderColor: 'rgba(148,163,184,0.4)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 18 },
        shadowOpacity: 0.25,
        shadowRadius: 30,
        elevation: 18,
    },
    headerContainer: {
        marginBottom: 20,
    },
    logoText: {
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: 1.5,
        color: '#a5b4fc',
        marginBottom: 6,
    },
    titleText: {
        fontSize: 20,
        fontWeight: '700',
        color: '#e5e7eb',
        marginBottom: 4,
    },
    subtitleText: {
        fontSize: 13,
        color: '#9ca3af',
    },
    formSection: {
        marginTop: 8,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#e5e7eb',
        marginBottom: 8,
        letterSpacing: 0.4,
    },
    labelSpacing: {
        marginTop: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(15,23,42,0.9)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(148,163,184,0.45)',
        paddingHorizontal: 14,
        height: 52,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: '#f9fafb',
        paddingVertical: 10,
    },
    errorText: {
        marginTop: 6,
        fontSize: 12,
        color: '#f97373',
    },
    authErrorText: {
        textAlign: 'left',
        marginTop: 10,
    },
    rowBetween: {
        marginTop: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rememberMeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(148,163,184,0.7)',
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(15,23,42,0.7)',
    },
    checkboxChecked: {
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56,189,248,0.15)',
    },
    checkboxDot: {
        width: 10,
        height: 10,
        borderRadius: 3,
        backgroundColor: '#38bdf8',
    },
    rememberMeText: {
        fontSize: 12,
        color: '#e5e7eb',
    },
    loginButton: {
        marginTop: 24,
        height: 50,
        borderRadius: 999,
        backgroundColor: '#4f46e5',
    },
    loginButtonDisabled: {
        backgroundColor: '#4b5563',
    },
    footerText: {
        marginTop: 18,
        fontSize: 11,
        color: '#6b7280',
        textAlign: 'center',
    },
});
