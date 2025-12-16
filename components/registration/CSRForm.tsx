/**
 * CSR-specific Registration Form
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FormInput } from '@/components/FormInput';
import { FormFileUpload } from '@/components/FormFileUpload';
import { CommonRegistrationFields } from '@/types/registration';

interface CSRFormProps {
  commonData: CommonRegistrationFields;
}

export function CSRRegistrationForm({ commonData }: CSRFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    compliances: '',
    csrPolicyDocument: null,
    csrHead: '',
    csrDirector1: '',
    csrDirector2: '',
    boardMember1: '',
    boardMember2: '',
    boardMember3: '',
    committeeMember1: '',
    committeeMember2: '',
    committeeMember3: '',
    lastFYReport: null,
    lastFYCSRReport: null,
    totalFundsAllocated: '',
    fundsSpent: '',
    unspentFunds: '',
    fundsTransferredToSpecialAccount: '',
    partnerType: '',
    costEstimateOfProject: '',
    tenureOfProject: '',
    fundsReceived: '',
    overheads: '',
    financialSummaryLastQuarter: '',
    costPerBeneficiary: '',
    costPerUnitOfDelivery: '',
    itReturnsDocument: null,
  });

  const [errors, setErrors] = useState<any>({});

  const handleSubmit = async () => {
    const newErrors: any = {};

    if (!formData.compliances) newErrors.compliances = 'Required';
    if (!formData.csrHead) newErrors.csrHead = 'Required';
    if (!formData.totalFundsAllocated) newErrors.totalFundsAllocated = 'Required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      const registrationData = {
        ...commonData,
        accountType: 'CSR' as const,
        ...formData,
        csrMembers: {
          head: formData.csrHead,
          directors: [formData.csrDirector1, formData.csrDirector2],
          boardMembers: [formData.boardMember1, formData.boardMember2, formData.boardMember3],
          committeeMembers: [formData.committeeMember1, formData.committeeMember2, formData.committeeMember3],
        },
        totalFundsAllocated: parseFloat(formData.totalFundsAllocated) || 0,
        fundsSpent: parseFloat(formData.fundsSpent) || 0,
        unspentFunds: parseFloat(formData.unspentFunds) || 0,
        fundsTransferredToSpecialAccount: parseFloat(formData.fundsTransferredToSpecialAccount) || 0,
        costEstimateOfProject: parseFloat(formData.costEstimateOfProject) || 0,
        fundsReceived: parseFloat(formData.fundsReceived) || 0,
        overheads: parseFloat(formData.overheads) || 0,
        costPerBeneficiary: parseFloat(formData.costPerBeneficiary) || 0,
        costPerUnitOfDelivery: parseFloat(formData.costPerUnitOfDelivery) || 0,
      };

      // TODO: Call API
      console.log('CSR Registration:', registrationData);

      Alert.alert(
        'Success',
        'Your CSR registration has been submitted successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.push('/login' as any),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.formCard}>
        <Text style={styles.title}>CSR Registration</Text>
        <Text style={styles.subtitle}>
          Corporate Social Responsibility Details
        </Text>

        <View style={styles.stepIndicator}>
          <View style={styles.stepDot} />
          <View style={styles.stepLine} />
          <View style={[styles.stepDot, styles.stepDotActive]} />
        </View>
        <Text style={styles.stepText}>Step 2 of 2: CSR Details</Text>

        {/* Compliance */}
        <Text style={styles.sectionTitle}>Compliance Information</Text>

        <FormInput
          label="Compliances"
          value={formData.compliances}
          onChangeText={(value) => setFormData({ ...formData, compliances: value })}
          error={errors.compliances}
          required
          multiline
          numberOfLines={4}
          placeholder="List your compliance requirements"
        />

        <FormFileUpload
          label="CSR Policy Document"
          value={formData.csrPolicyDocument}
          onChange={(file) => setFormData({ ...formData, csrPolicyDocument: file })}
          required
        />

        {/* CSR Committee Members */}
        <Text style={styles.sectionTitle}>CSR Committee Members</Text>

        <FormInput
          label="Head"
          value={formData.csrHead}
          onChangeText={(value) => setFormData({ ...formData, csrHead: value })}
          error={errors.csrHead}
          required
          placeholder="Committee Head Name"
        />

        <FormInput
          label="Director 1"
          value={formData.csrDirector1}
          onChangeText={(value) => setFormData({ ...formData, csrDirector1: value })}
          placeholder="Director Name"
        />

        <FormInput
          label="Director 2"
          value={formData.csrDirector2}
          onChangeText={(value) => setFormData({ ...formData, csrDirector2: value })}
          placeholder="Director Name"
        />

        <FormInput
          label="Board Member 1"
          value={formData.boardMember1}
          onChangeText={(value) => setFormData({ ...formData, boardMember1: value })}
          placeholder="Board Member Name"
        />

        <FormInput
          label="Board Member 2"
          value={formData.boardMember2}
          onChangeText={(value) => setFormData({ ...formData, boardMember2: value })}
          placeholder="Board Member Name"
        />

        <FormInput
          label="Board Member 3"
          value={formData.boardMember3}
          onChangeText={(value) => setFormData({ ...formData, boardMember3: value })}
          placeholder="Board Member Name"
        />

        <FormInput
          label="Committee Member 1"
          value={formData.committeeMember1}
          onChangeText={(value) => setFormData({ ...formData, committeeMember1: value })}
          placeholder="Committee Member Name"
        />

        <FormInput
          label="Committee Member 2"
          value={formData.committeeMember2}
          onChangeText={(value) => setFormData({ ...formData, committeeMember2: value })}
          placeholder="Committee Member Name"
        />

        <FormInput
          label="Committee Member 3"
          value={formData.committeeMember3}
          onChangeText={(value) => setFormData({ ...formData, committeeMember3: value })}
          placeholder="Committee Member Name"
        />

        {/* Financial Information */}
        <Text style={styles.sectionTitle}>Financial Information</Text>

        <FormInput
          label="Total Funds Allocated (₹)"
          value={formData.totalFundsAllocated}
          onChangeText={(value) =>
            setFormData({ ...formData, totalFundsAllocated: value })
          }
          error={errors.totalFundsAllocated}
          required
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        <FormInput
          label="Funds Spent (₹)"
          value={formData.fundsSpent}
          onChangeText={(value) => setFormData({ ...formData, fundsSpent: value })}
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        <FormInput
          label="Unspent Funds (₹)"
          value={formData.unspentFunds}
          onChangeText={(value) => setFormData({ ...formData, unspentFunds: value })}
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        <FormInput
          label="Funds Transferred to Special Account (₹)"
          value={formData.fundsTransferredToSpecialAccount}
          onChangeText={(value) =>
            setFormData({ ...formData, fundsTransferredToSpecialAccount: value })
          }
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        <FormInput
          label="Funds Received (₹)"
          value={formData.fundsReceived}
          onChangeText={(value) => setFormData({ ...formData, fundsReceived: value })}
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        <FormInput
          label="Overheads (₹)"
          value={formData.overheads}
          onChangeText={(value) => setFormData({ ...formData, overheads: value })}
          keyboardType="numeric"
          placeholder="Amount in Rupees"
        />

        {/* Project Information */}
        <Text style={styles.sectionTitle}>Project Information</Text>

        <FormInput
          label="Partner Type"
          value={formData.partnerType}
          onChangeText={(value) => setFormData({ ...formData, partnerType: value })}
          placeholder="Type of implementation partner"
        />

        <FormInput
          label="Cost Estimate of the Project (₹)"
          value={formData.costEstimateOfProject}
          onChangeText={(value) =>
            setFormData({ ...formData, costEstimateOfProject: value })
          }
          keyboardType="numeric"
          placeholder="Project cost estimate"
        />

        <FormInput
          label="Tenure of the Project"
          value={formData.tenureOfProject}
          onChangeText={(value) => setFormData({ ...formData, tenureOfProject: value })}
          placeholder="E.g., 12 months, 2 years"
        />

        <FormInput
          label="Cost Per Beneficiary (₹)"
          value={formData.costPerBeneficiary}
          onChangeText={(value) =>
            setFormData({ ...formData, costPerBeneficiary: value })
          }
          keyboardType="numeric"
          placeholder="Average cost per beneficiary"
        />

        <FormInput
          label="Cost Per Unit of Delivery (₹)"
          value={formData.costPerUnitOfDelivery}
          onChangeText={(value) =>
            setFormData({ ...formData, costPerUnitOfDelivery: value })
          }
          keyboardType="numeric"
          placeholder="Unit delivery cost"
        />

        <FormInput
          label="Financial Summary for the Last Quarter"
          value={formData.financialSummaryLastQuarter}
          onChangeText={(value) =>
            setFormData({ ...formData, financialSummaryLastQuarter: value })
          }
          multiline
          numberOfLines={4}
          placeholder="Summary of last quarter's financial activities"
        />

        {/* Document Uploads */}
        <Text style={styles.sectionTitle}>Upload Documents</Text>

        <FormFileUpload
          label="Last FY Report"
          value={formData.lastFYReport}
          onChange={(file) => setFormData({ ...formData, lastFYReport: file })}
          required
        />

        <FormFileUpload
          label="Last FY CSR Report"
          value={formData.lastFYCSRReport}
          onChange={(file) => setFormData({ ...formData, lastFYCSRReport: file })}
          required
        />

        <FormFileUpload
          label="IT Returns Filed for the Past FY"
          value={formData.itReturnsDocument}
          onChange={(file) => setFormData({ ...formData, itReturnsDocument: file })}
          required
        />

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Complete Registration</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 20 },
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
    fontSize: 24,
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
    backgroundColor: '#5856D6',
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 24,
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#5856D6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
