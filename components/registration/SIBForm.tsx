/**
 * SIB-specific Registration Form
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
import { FormPicker } from '@/components/FormPicker';
import { FormRating } from '@/components/FormRating';
import { CommonRegistrationFields } from '@/types/registration';

interface SIBFormProps {
  commonData: CommonRegistrationFields;
}

export function SIBRegistrationForm({ commonData }: SIBFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    qualification: '',
    typeOfBenefit: '',
    placeOfBenefit: '',
    daysOfBenefit: '',
    resultOfBenefit: '',
    lifeImpact: '',
    stillNeedBenefit: '',
    benefitDurationNeeded: '',
    deliverySatisfactory: '',
    knowsSponsor: '',
    sponsorName: '',
    suggestions: '',
    agencyRating: 0,
    coordinatorRating: 0,
    projectRating: 0,
    socialImprovementRating: 0,
    skillImprovementRating: 0,
    resourceImprovementRating: 0,
    accessImprovementRating: 0,
  });

  const [errors, setErrors] = useState<any>({});

  const handleSubmit = async () => {
    // Validate all fields
    const newErrors: any = {};

    if (!formData.age || parseInt(formData.age) < 18) {
      newErrors.age = 'You must be at least 18 years old';
    }
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.qualification) newErrors.qualification = 'Qualification is required';
    if (!formData.typeOfBenefit) newErrors.typeOfBenefit = 'Type of benefit is required';
    if (!formData.placeOfBenefit) newErrors.placeOfBenefit = 'Place of benefit is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      // Combine common and SIB-specific data
      const registrationData = {
        ...commonData,
        accountType: 'SIB' as const,
        ...formData,
        age: parseInt(formData.age),
        daysOfBenefit: parseInt(formData.daysOfBenefit) || 0,
        stillNeedBenefit: formData.stillNeedBenefit === 'yes',
        deliverySatisfactory: formData.deliverySatisfactory === 'yes',
        knowsSponsor: formData.knowsSponsor === 'yes',
      };

      // TODO: Call API to register
      console.log('Registration data:', registrationData);

      Alert.alert(
        'Success',
        'Your registration has been submitted successfully!',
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
        <Text style={styles.title}>SIB Registration</Text>
        <Text style={styles.subtitle}>
          Tell us about your benefits and experiences
        </Text>

        <View style={styles.stepIndicator}>
          <View style={styles.stepDot} />
          <View style={styles.stepLine} />
          <View style={[styles.stepDot, styles.stepDotActive]} />
        </View>
        <Text style={styles.stepText}>Step 2 of 2: SIB Details</Text>

        {/* Personal Information */}
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <FormInput
          label="Age"
          value={formData.age}
          onChangeText={(value) => setFormData({ ...formData, age: value })}
          error={errors.age}
          required
          keyboardType="numeric"
          placeholder="Enter your age"
        />

        <FormPicker
          label="Gender"
          value={formData.gender}
          onValueChange={(value) => setFormData({ ...formData, gender: value })}
          options={[
            { label: 'Male', value: 'Male' },
            { label: 'Female', value: 'Female' },
            { label: 'Other', value: 'Other' },
            { label: 'Prefer not to say', value: 'Prefer not to say' },
          ]}
          error={errors.gender}
          required
        />

        <FormInput
          label="Qualification"
          value={formData.qualification}
          onChangeText={(value) => setFormData({ ...formData, qualification: value })}
          error={errors.qualification}
          required
          placeholder="Enter your educational qualification"
        />

        {/* Benefit Information */}
        <Text style={styles.sectionTitle}>Benefit Information</Text>

        <FormInput
          label="What type of benefit?"
          value={formData.typeOfBenefit}
          onChangeText={(value) => setFormData({ ...formData, typeOfBenefit: value })}
          error={errors.typeOfBenefit}
          required
          placeholder="E.g., Education, Healthcare, Skill Training"
        />

        <FormInput
          label="Place of benefit?"
          value={formData.placeOfBenefit}
          onChangeText={(value) => setFormData({ ...formData, placeOfBenefit: value })}
          error={errors.placeOfBenefit}
          required
          placeholder="Location where you receive benefits"
        />

        <FormInput
          label="How many days of benefit?"
          value={formData.daysOfBenefit}
          onChangeText={(value) => setFormData({ ...formData, daysOfBenefit: value })}
          keyboardType="numeric"
          placeholder="Number of days"
        />

        {/* Impact Assessment */}
        <Text style={styles.sectionTitle}>Impact Assessment</Text>

        <FormInput
          label="What was the result of the benefit till now?"
          value={formData.resultOfBenefit}
          onChangeText={(value) => setFormData({ ...formData, resultOfBenefit: value })}
          multiline
          numberOfLines={4}
          placeholder="Describe the outcomes you've experienced"
        />

        <FormInput
          label="What was the change/impact that changed your life?"
          value={formData.lifeImpact}
          onChangeText={(value) => setFormData({ ...formData, lifeImpact: value })}
          multiline
          numberOfLines={4}
          placeholder="Describe the changes in your life"
        />

        {/* Ongoing Needs */}
        <Text style={styles.sectionTitle}>Ongoing Needs</Text>

        <FormPicker
          label="Do you still need the benefit?"
          value={formData.stillNeedBenefit}
          onValueChange={(value) => setFormData({ ...formData, stillNeedBenefit: value })}
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
        />

        {formData.stillNeedBenefit === 'yes' && (
          <FormInput
            label="For how long do you need it?"
            value={formData.benefitDurationNeeded}
            onChangeText={(value) =>
              setFormData({ ...formData, benefitDurationNeeded: value })
            }
            placeholder="E.g., 6 months, 1 year"
          />
        )}

        {/* Satisfaction */}
        <Text style={styles.sectionTitle}>Satisfaction & Feedback</Text>

        <FormPicker
          label="Is the delivery of the benefit satisfactory?"
          value={formData.deliverySatisfactory}
          onValueChange={(value) =>
            setFormData({ ...formData, deliverySatisfactory: value })
          }
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
        />

        <FormPicker
          label="Do you know who your actual sponsor for the benefit is?"
          value={formData.knowsSponsor}
          onValueChange={(value) => setFormData({ ...formData, knowsSponsor: value })}
          options={[
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ]}
        />

        {formData.knowsSponsor === 'yes' && (
          <FormInput
            label="Sponsor Name"
            value={formData.sponsorName}
            onChangeText={(value) => setFormData({ ...formData, sponsorName: value })}
            placeholder="Enter sponsor name"
          />
        )}

        <FormInput
          label="Any suggestions please provide below"
          value={formData.suggestions}
          onChangeText={(value) => setFormData({ ...formData, suggestions: value })}
          multiline
          numberOfLines={4}
          placeholder="Share your suggestions for improvement"
        />

        {/* Ratings */}
        <Text style={styles.sectionTitle}>Your Ratings</Text>
        <Text style={styles.ratingDescription}>
          Please rate the following aspects (1-5 stars)
        </Text>

        <FormRating
          label="Rate your agency (performance and delivery)"
          value={formData.agencyRating}
          onChange={(value) => setFormData({ ...formData, agencyRating: value })}
        />

        <FormRating
          label="Rate your coordinator (help, support, communication and delivery)"
          value={formData.coordinatorRating}
          onChange={(value) => setFormData({ ...formData, coordinatorRating: value })}
        />

        <FormRating
          label="Rate your project (if it is necessary to you)"
          value={formData.projectRating}
          onChange={(value) => setFormData({ ...formData, projectRating: value })}
        />

        <FormRating
          label="Rate your social improvement (change in your social status)"
          value={formData.socialImprovementRating}
          onChange={(value) =>
            setFormData({ ...formData, socialImprovementRating: value })
          }
        />

        <FormRating
          label="Rate your skill improvement (how many new skills you developed)"
          value={formData.skillImprovementRating}
          onChange={(value) =>
            setFormData({ ...formData, skillImprovementRating: value })
          }
        />

        <FormRating
          label="Rate your resource improvement (funds, water, energy, infrastructure)"
          value={formData.resourceImprovementRating}
          onChange={(value) =>
            setFormData({ ...formData, resourceImprovementRating: value })
          }
        />

        <FormRating
          label="Rate your access improvement (technology, resource, literacy)"
          value={formData.accessImprovementRating}
          onChange={(value) =>
            setFormData({ ...formData, accessImprovementRating: value })
          }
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
  container: {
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
    backgroundColor: '#34C759',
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
  ratingDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#34C759',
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
