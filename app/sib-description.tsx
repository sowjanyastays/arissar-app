/**
 * Social Impact Beneficiary (SIB) Description Page
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Sidebar } from '@/components/Sidebar';

export default function SIBDescriptionPage() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setSidebarVisible(true)}
          style={styles.menuButton}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Social Impact Beneficiary</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Social Impact Beneficiary (SIB)
          </Text>
          <Text style={styles.heroSubtitle}>
            Your Voice Matters in Creating Social Change
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is a Social Impact Beneficiary?</Text>
          <Text style={styles.sectionText}>
            A Social Impact Beneficiary (SIB) is an individual or community member
            who receives social welfare benefits, services, or support through
            various programs run by NGOs and funded by CSR initiatives.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Register as an SIB?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Track all the benefits and services you receive in one place
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Share your story and the impact these programs have on your life
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Rate and provide feedback on programs and services
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Connect directly with your sponsors and support network
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Help improve programs through your valuable feedback
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Be part of measuring real social impact
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Information Do We Collect?</Text>
          <Text style={styles.sectionText}>
            When you register as an SIB, we collect information about:
          </Text>
          <View style={styles.infoList}>
            <Text style={styles.infoItem}>• Your basic profile (age, gender, qualification)</Text>
            <Text style={styles.infoItem}>• Benefits you're receiving</Text>
            <Text style={styles.infoItem}>• The impact and changes in your life</Text>
            <Text style={styles.infoItem}>• Your experience with service delivery</Text>
            <Text style={styles.infoItem}>• Your ratings and feedback</Text>
          </View>
          <Text style={styles.privacyNote}>
            All your information is kept confidential and secure.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Impact Ratings</Text>
          <Text style={styles.sectionText}>
            As an SIB, you can rate different aspects of the support you receive:
          </Text>
          <View style={styles.ratingsList}>
            <Text style={styles.ratingItem}>
              🏢 <Text style={styles.bold}>Agency Performance</Text> - How well
              the organization serves you
            </Text>
            <Text style={styles.ratingItem}>
              👤 <Text style={styles.bold}>Coordinator Support</Text> - Quality
              of help and communication
            </Text>
            <Text style={styles.ratingItem}>
              📋 <Text style={styles.bold}>Project Relevance</Text> - How
              necessary the project is for you
            </Text>
            <Text style={styles.ratingItem}>
              🌟 <Text style={styles.bold}>Social Improvement</Text> - Changes
              in your social status
            </Text>
            <Text style={styles.ratingItem}>
              💡 <Text style={styles.bold}>Skill Development</Text> - New
              skills you've gained
            </Text>
            <Text style={styles.ratingItem}>
              📊 <Text style={styles.bold}>Resource Access</Text> - Improvement
              in funds, water, energy, infrastructure
            </Text>
            <Text style={styles.ratingItem}>
              🔓 <Text style={styles.bold}>Access Improvement</Text> -
              Technology, resources, literacy access
            </Text>
          </View>
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Ready to Share Your Story?</Text>
          <Text style={styles.ctaText}>
            Register now to become part of a transparent social impact ecosystem.
          </Text>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push('/register' as any)}
          >
            <Text style={styles.registerButtonText}>Register as SIB</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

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
  hero: {
    backgroundColor: '#34C759',
    padding: 32,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  section: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 16,
  },
  benefitsList: {
    marginTop: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 18,
    color: '#34C759',
    marginRight: 12,
    fontWeight: 'bold',
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  infoList: {
    marginTop: 12,
    marginBottom: 16,
  },
  infoItem: {
    fontSize: 15,
    color: '#666',
    lineHeight: 26,
  },
  privacyNote: {
    fontSize: 14,
    color: '#34C759',
    fontStyle: 'italic',
    marginTop: 8,
  },
  ratingsList: {
    marginTop: 12,
  },
  ratingItem: {
    fontSize: 15,
    color: '#666',
    lineHeight: 28,
    marginBottom: 8,
  },
  bold: {
    fontWeight: 'bold',
    color: '#333',
  },
  ctaSection: {
    padding: 32,
    backgroundColor: '#fff',
    alignItems: 'center',
    marginBottom: 20,
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  registerButton: {
    backgroundColor: '#34C759',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
