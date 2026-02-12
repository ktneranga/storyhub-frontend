import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { AppLogo, PrimaryButton, TextInputWithIcon } from '../components';
import { colors, spacing, typography } from '../theme';

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const validCredentials = [
      { email: 'test@example.com', password: '123456' },
      { email: 'admin@app.com', password: 'password' },
      { email: 'user@demo.com', password: 'demo123' }
    ];

    const isValidUser = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (isValidUser) {
      Alert.alert('Success', 'Sign in successful!', [
        { text: 'OK', onPress: () => navigation.navigate('MainTabs') }
      ]);
    } else {
      Alert.alert('Error', 'Invalid email or password');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <View style={styles.logoSection}>
            <AppLogo size="large" />
            <Text style={styles.welcomeTitle}>Welcome back!</Text>
            <Text style={styles.welcomeSubtitle}>Sign in to continue your reading journey</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <TextInputWithIcon
                icon="mail-outline"
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputContainer}>
              <TextInputWithIcon
                icon="lock-closed-outline"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                showPasswordToggle
                isPasswordVisible={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <PrimaryButton title="Sign In" onPress={handleSignIn} fullWidth />
          </View>

          <View style={styles.signUpSection}>
            <Text style={styles.switchText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.switchLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.xxl,
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 50,
  },
  welcomeTitle: {
    ...typography.screenTitle,
    color: colors.textDark,
    marginTop: 40,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    ...typography.body,
    color: colors.textGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  form: {
    marginBottom: spacing.xxxl,
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: spacing.xxl,
  },
  forgotPasswordText: {
    color: colors.primary,
    ...typography.bodySmallBold,
  },
  signUpSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchText: {
    ...typography.body,
    color: colors.textGray,
  },
  switchLink: {
    ...typography.bodyBold,
    color: colors.primary,
  },
});
