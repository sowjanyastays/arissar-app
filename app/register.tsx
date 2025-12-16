/**
 * Multi-step Registration Page
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Sidebar } from '@/components/Sidebar';
import { FormInput } from '@/components/FormInput';
import { FormPicker } from '@/components/FormPicker';
import { AccountType } from '@/types/registration';
import { validateCommonFields } from '@/utils/validation';

// Import type-specific forms
import { NGORegistrationForm } from '@/components/registration/NGOForm';
import { CSRRegistrationForm } from '@/components/registration/CSRForm';
import { SIBRegistrationForm } from '@/components/registration/SIBForm';

export default function RegisterPage() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [step, setStep] = useState(1); // 1: Common fields, 2: Type-specific fields

  const [commonData, setCommonData] = useState({
    userName: '',
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    accountType: '' as AccountType | '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<any>({});

  const handleCommonFieldsNext = () => {
    if (!commonData.accountType) {
      Alert.alert('Error', 'Please select an account type');
      return;
    }

    if (commonData.password !== commonData.confirmPassword) {
      setErrors({ ...errors, confirmPassword: 'Passwords do not match' });
      return;
    }

    const validationErrors = validateCommonFields(commonData);
    if (validationErrors.length > 0) {
      const errorObj: any = {};
      validationErrors.forEach(err => {
        errorObj[err.field] = err.message;
      });
      setErrors(errorObj);
      Alert.alert('Validation Error', 'Please fix the errors and try again');
      return;
    }

    setErrors({});
    setStep(2);
  };

  const renderTypeSpecificForm = () => {
    switch (commonData.accountType) {
      case 'NGO':
        return <NGORegistrationForm commonData={commonData} />;
      case 'CSR':
        return <CSRRegistrationForm commonData={commonData} />;
      case 'SIB':
        return <SIBRegistrationForm commonData={commonData} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setSidebarVisible(true)}
          style={styles.menuButton}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Register</Text>
        <TouchableOpacity
          onPress={() => {
            if (step === 2) {
              setStep(1);
            } else {
              router.back();
            }
          }}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      {step === 1 ? (
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <View style={styles.formCard}>
            <Text style={styles.title}>Create Your Account</Text>
            <Text style={styles.subtitle}>
              Join the ARISSAR platform and make an impact
            </Text>

            <View style={styles.stepIndicator}>
              <View style={[styles.stepDot, styles.stepDotActive]} />
              <View style={styles.stepLine} />
              <View style={styles.stepDot} />
            </View>
            <Text style={styles.stepText}>Step 1 of 2: Basic Information</Text>

            <FormInput
              label="User Name"
              value={commonData.userName}
              onChangeText={(value) =>
                setCommonData({ ...commonData, userName: value })
              }
              error={errors.userName}
              required
              placeholder="Choose a username"
              autoCapitalize="none"
            />

            <FormInput
              label="Full Name"
              value={commonData.name}
              onChangeText={(value) =>
                setCommonData({ ...commonData, name: value })
              }
              error={errors.name}
              required
              placeholder="Enter your full name"
            />

            <FormInput
              label="Email Address"
              value={commonData.email}
              onChangeText={(value) =>
                setCommonData({ ...commonData, email: value })
              }
              error={errors.email}
              required
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter your email"
            />

            <FormInput
              label="Phone Number"
              value={commonData.phoneNumber}
              onChangeText={(value) =>
                setCommonData({ ...commonData, phoneNumber: value })
              }
              error={errors.phoneNumber}
              required
              keyboardType="phone-pad"
              placeholder="Enter 10-digit phone number"
            />

            <FormInput
              label="Address"
              value={commonData.address}
              onChangeText={(value) =>
                setCommonData({ ...commonData, address: value })
              }
              error={errors.address}
              required
              multiline
              numberOfLines={3}
              placeholder="Enter your address"
            />

            <FormPicker
              label="Account Type"
              value={commonData.accountType}
              onValueChange={(value) =>
                setCommonData({ ...commonData, accountType: value as AccountType })
              }
              options={[
                { label: 'Social Impact Beneficiary (SIB)', value: 'SIB' },
                { label: 'Non-Governmental Organization (NGO)', value: 'NGO' },
                { label: 'Corporate Social Responsibility (CSR)', value: 'CSR' },
              ]}
              error={errors.accountType}
              required
            />

            <FormInput
              label="Password"
              value={commonData.password}
              onChangeText={(value) =>
                setCommonData({ ...commonData, password: value })
              }
              error={errors.password}
              required
              secureTextEntry
              autoCapitalize="none"
              placeholder="Create a password"
            />

            <FormInput
              label="Confirm Password"
              value={commonData.confirmPassword}
              onChangeText={(value) =>
                setCommonData({ ...commonData, confirmPassword: value })
              }
              error={errors.confirmPassword}
              required
              secureTextEntry
              autoCapitalize="none"
              placeholder="Re-enter your password"
            />

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleCommonFieldsNext}
            >
              <Text style={styles.nextButtonText}>Next →</Text>
            </TouchableOpacity>

            <View style={styles.loginPrompt}>
              <Text style={styles.loginPromptText}>
                Already have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.push('/login' as any)}>
                <Text style={styles.loginLink}>Login here</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.typeFormContainer}>
          {renderTypeSpecificForm()}
        </View>
      )}

      <Sidebar
        visible={sidebarVisible}
        onClose={() => setSidebarVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#007AFF',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ddd',
  },
  stepDotActive: {
    backgroundColor: '#007AFF',
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: '#ddd',
    marginHorizontal: 8,
  },
  stepText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  nextButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  loginPromptText: {
    fontSize: 14,
    color: '#666',
  },
  loginLink: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  typeFormContainer: {
    flex: 1,
  },
});
