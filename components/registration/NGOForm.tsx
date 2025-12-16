/**
 * NGO-specific Registration Form
 * This is a template - expand with all fields as needed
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

interface NGOFormProps {
  commonData: CommonRegistrationFields;
}

export function NGORegistrationForm({ commonData }: NGOFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    yearsOfOperation: '',
    areaOfWork: '',
    projectsCompleted: '',
    typeOfProject: '',
    typeOfBeneficiary: '',
    numberOfEmployees: '',
    projectLocation: '',
    typeOfOrientation: '',
    organizationType: '',
    projectsInProgress: '',
    registrationNumber: '',
    registrationCertificate: null,
    panDocument: null,
    addressProof: null,
    itrDocument: null,
    memorandumOfAssociation: null,
    certificate80G: null,
    registrationDocNumber: '',
    panNumber: '',
    completedProjectsLastFY: '',
    currentlyRunningProjects: '',
    beneficiaryOrganizationType: '',
    projectsExplanation: '',
    missionStatement: '',
  });

  const [errors, setErrors] = useState<any>({});

  const handleSubmit = async () => {
    // Basic validation
    const newErrors: any = {};

    if (!formData.yearsOfOperation) newErrors.yearsOfOperation = 'Required';
    if (!formData.areaOfWork) newErrors.areaOfWork = 'Required';
    if (!formData.registrationNumber) newErrors.registrationNumber = 'Required';
    if (!formData.panNumber) newErrors.panNumber = 'Required';
    if (!formData.missionStatement) newErrors.missionStatement = 'Required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      const registrationData = {
        ...commonData,
        accountType: 'NGO' as const,
        ...formData,
        yearsOfOperation: parseInt(formData.yearsOfOperation) || 0,
        projectsCompleted: parseInt(formData.projectsCompleted) || 0,
        numberOfEmployees: parseInt(formData.numberOfEmployees) || 0,
        projectsInProgress: parseInt(formData.projectsInProgress) || 0,
        completedProjectsLastFY: parseInt(formData.completedProjectsLastFY) || 0,
        currentlyRunningProjects: parseInt(formData.currentlyRunningProjects) || 0,
      };

      // TODO: Call API
      console.log('NGO Registration:', registrationData);

      Alert.alert(
        'Success',
        'Your NGO registration has been submitted successfully!',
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
        <Text style={styles.title}>NGO Registration</Text>
        <Text style={styles.subtitle}>
          Tell us about your organization
        </Text>

        <View style={styles.stepIndicator}>
          <View style={styles.stepDot} />
          <View style={styles.stepLine} />
          <View style={[styles.stepDot, styles.stepDotActive]} />
        </View>
        <Text style={styles.stepText}>Step 2 of 2: NGO Details</Text>

        {/* Organization Profile */}
        <Text style={styles.sectionTitle}>Organization Profile</Text>

        <FormInput
          label="Years of Operation"
          value={formData.yearsOfOperation}
          onChangeText={(value) => setFormData({ ...formData, yearsOfOperation: value })}
          error={errors.yearsOfOperation}
          required
          keyboardType="numeric"
          placeholder="Number of years"
        />

        <FormInput
          label="Specify Area of Work"
          value={formData.areaOfWork}
          onChangeText={(value) => setFormData({ ...formData, areaOfWork: value })}
          error={errors.areaOfWork}
          required
          placeholder="E.g., Education, Healthcare, Environment"
        />

        <FormInput
          label="Organization Type"
          value={formData.organizationType}
          onChangeText={(value) => setFormData({ ...formData, organizationType: value })}
          placeholder="E.g., Trust, Society, Section 8 Company"
        />

        <FormInput
          label="Type of Orientation"
          value={formData.typeOfOrientation}
          onChangeText={(value) => setFormData({ ...formData, typeOfOrientation: value })}
          placeholder="E.g., Service, Advocacy, Research"
        />

        <FormInput
          label="Number of Employees"
          value={formData.numberOfEmployees}
          onChangeText={(value) => setFormData({ ...formData, numberOfEmployees: value })}
          keyboardType="numeric"
          placeholder="Total employees"
        />

        {/* Project Information */}
        <Text style={styles.sectionTitle}>Project Information</Text>

        <FormInput
          label="Number of Projects Completed"
          value={formData.projectsCompleted}
          onChangeText={(value) => setFormData({ ...formData, projectsCompleted: value })}
          keyboardType="numeric"
          placeholder="Total projects completed"
        />

        <FormInput
          label="Number of Projects in Progress"
          value={formData.projectsInProgress}
          onChangeText={(value) => setFormData({ ...formData, projectsInProgress: value })}
          keyboardType="numeric"
          placeholder="Currently running projects"
        />

        <FormInput
          label="Type of Project"
          value={formData.typeOfProject}
          onChangeText={(value) => setFormData({ ...formData, typeOfProject: value })}
          placeholder="Main project categories"
        />

        <FormInput
          label="Type of Beneficiary"
          value={formData.typeOfBeneficiary}
          onChangeText={(value) => setFormData({ ...formData, typeOfBeneficiary: value })}
          placeholder="Who benefits from your work?"
        />

        <FormInput
          label="Project Location"
          value={formData.projectLocation}
          onChangeText={(value) => setFormData({ ...formData, projectLocation: value })}
          placeholder="Locations where you work"
        />

        <FormInput
          label="Completed Projects Last FY"
          value={formData.completedProjectsLastFY}
          onChangeText={(value) =>
            setFormData({ ...formData, completedProjectsLastFY: value })
          }
          keyboardType="numeric"
        />

        <FormInput
          label="Currently Running Projects"
          value={formData.currentlyRunningProjects}
          onChangeText={(value) =>
            setFormData({ ...formData, currentlyRunningProjects: value })
          }
          keyboardType="numeric"
        />

        <FormInput
          label="Please Name and Explain Projects Below Briefly"
          value={formData.projectsExplanation}
          onChangeText={(value) =>
            setFormData({ ...formData, projectsExplanation: value })
          }
          multiline
          numberOfLines={6}
          placeholder="Describe your key projects"
        />

        <FormInput
          label="Mission Statement"
          value={formData.missionStatement}
          onChangeText={(value) => setFormData({ ...formData, missionStatement: value })}
          error={errors.missionStatement}
          required
          multiline
          numberOfLines={4}
          placeholder="Your organization's mission"
        />

        {/* Registration & Legal Documents */}
        <Text style={styles.sectionTitle}>Registration & Legal Documents</Text>

        <FormInput
          label="Registration Number"
          value={formData.registrationNumber}
          onChangeText={(value) =>
            setFormData({ ...formData, registrationNumber: value })
          }
          error={errors.registrationNumber}
          required
          placeholder="Official registration number"
        />

        <FormInput
          label="Registration Document Number"
          value={formData.registrationDocNumber}
          onChangeText={(value) =>
            setFormData({ ...formData, registrationDocNumber: value })
          }
          placeholder="Document reference number"
        />

        <FormInput
          label="PAN Number"
          value={formData.panNumber}
          onChangeText={(value) => setFormData({ ...formData, panNumber: value })}
          error={errors.panNumber}
          required
          placeholder="AAAAA9999A format"
          autoCapitalize="characters"
        />

        {/* Document Uploads */}
        <Text style={styles.sectionTitle}>Upload Documents</Text>

        <FormFileUpload
          label="Registration Certificate"
          value={formData.registrationCertificate}
          onChange={(file) =>
            setFormData({ ...formData, registrationCertificate: file })
          }
          required
        />

        <FormFileUpload
          label="PAN Document"
          value={formData.panDocument}
          onChange={(file) => setFormData({ ...formData, panDocument: file })}
          required
        />

        <FormFileUpload
          label="Address Proof"
          value={formData.addressProof}
          onChange={(file) => setFormData({ ...formData, addressProof: file })}
          required
        />

        <FormFileUpload
          label="ITR - Income Tax Return"
          value={formData.itrDocument}
          onChange={(file) => setFormData({ ...formData, itrDocument: file })}
          required
        />

        <FormFileUpload
          label="Memorandum of Association / Articles of Association"
          value={formData.memorandumOfAssociation}
          onChange={(file) =>
            setFormData({ ...formData, memorandumOfAssociation: file })
          }
          required
        />

        <FormFileUpload
          label="80G Certificate (if applicable)"
          value={formData.certificate80G}
          onChange={(file) => setFormData({ ...formData, certificate80G: file })}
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
    backgroundColor: '#FF9500',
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
    backgroundColor: '#FF9500',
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
