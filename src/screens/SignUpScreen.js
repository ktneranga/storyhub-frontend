import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, Alert,
  KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity
} from 'react-native';
import { AppLogo, PrimaryButton, TextInputWithIcon } from '../components';
import { colors, spacing, typography } from '../theme';

export default function SignUpScreen({ navigation }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignUp = () => {
    const { username, email, password, confirmPassword } = formData;

    if (!username || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    console.log('Sign up with:', formData);
    Alert.alert('Success', 'Account created successfully!', [
      { text: 'OK', onPress: () => navigation.navigate('MainTabs') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.welcomeSection}>
              <AppLogo size="large" />
              <Text style={styles.welcomeSubtitle}>Join our community of readers and writers</Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <TextInputWithIcon
                  icon="person-outline"
                  placeholder="Username"
                  value={formData.username}
                  onChangeText={(v) => handleInputChange('username', v)}
                />
              </View>

              <View style={styles.inputContainer}>
                <TextInputWithIcon
                  icon="mail-outline"
                  placeholder="Email address"
                  value={formData.email}
                  onChangeText={(v) => handleInputChange('email', v)}
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputContainer}>
                <TextInputWithIcon
                  icon="lock-closed-outline"
                  placeholder="Password"
                  value={formData.password}
                  onChangeText={(v) => handleInputChange('password', v)}
                  secureTextEntry
                  showPasswordToggle
                  isPasswordVisible={showPassword}
                  onTogglePassword={() => setShowPassword(!showPassword)}
                />
              </View>

              <View style={styles.inputContainer}>
                <TextInputWithIcon
                  icon="lock-closed-outline"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChangeText={(v) => handleInputChange('confirmPassword', v)}
                  secureTextEntry
                  showPasswordToggle
                  isPasswordVisible={showConfirmPassword}
                  onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              </View>

              <View style={styles.termsSection}>
                <Text style={styles.termsText}>
                  By signing up, you agree to our{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text>
                  {' '}and{' '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </View>

              <PrimaryButton title="Create Account" onPress={handleSignUp} fullWidth />
            </View>

            <View style={styles.signInSection}>
              <Text style={styles.switchText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                <Text style={styles.switchLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.xxl,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
    marginTop: 40,
  },
  welcomeSubtitle: {
    ...typography.body,
    color: colors.textGray,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  form: {
    marginBottom: spacing.xxxl,
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  termsSection: {
    marginBottom: spacing.xxl,
  },
  termsText: {
    ...typography.bodySmall,
    color: colors.textGray,
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: {
    color: colors.primary,
    fontWeight: '600',
  },
  signInSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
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
