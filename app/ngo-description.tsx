/**
 * NGO Description Page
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

export default function NGODescriptionPage() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSidebarVisible(true)} style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NGO</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Non-Governmental Organizations</Text>
          <Text style={styles.heroSubtitle}>
            Amplify Your Impact, Showcase Your Work
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Who Are We Looking For?</Text>
          <Text style={styles.sectionText}>
            We welcome registered NGOs working across various sectors - from education
            and healthcare to environment and women empowerment. Whether you're a
            small community organization or a large national NGO, our platform helps
            you showcase your work and connect with funders.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Register Your NGO?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Access to verified CSR funding partners
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Centralized project and beneficiary management
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Showcase your track record and completed projects
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Transparent reporting and impact measurement
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Direct feedback from beneficiaries
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Enhanced credibility through verified documentation
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Registration Requirements</Text>
          <Text style={styles.sectionText}>
            To maintain the integrity of our platform, we require NGOs to provide:
          </Text>
          <View style={styles.reqList}>
            <Text style={styles.reqItem}>
              📋 <Text style={styles.bold}>Valid Registration Certificate</Text> - Your NGO's official registration
            </Text>
            <Text style={styles.reqItem}>
              🆔 <Text style={styles.bold}>PAN Documentation</Text> - Permanent Account Number
            </Text>
            <Text style={styles.reqItem}>
              🏠 <Text style={styles.bold}>Address Proof</Text> - Registered office address
            </Text>
            <Text style={styles.reqItem}>
              💰 <Text style={styles.bold}>ITR Documents</Text> - Income Tax Returns
            </Text>
            <Text style={styles.reqItem}>
              📜 <Text style={styles.bold}>MOA/AOA</Text> - Memorandum/Articles of Association
            </Text>
            <Text style={styles.reqItem}>
              🎯 <Text style={styles.bold}>80G Certificate</Text> - Tax exemption certificate (if applicable)
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Information We Need</Text>
          <Text style={styles.sectionText}>
            During registration, you'll share details about:
          </Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Organization Profile</Text>
              <Text style={styles.infoCardText}>
                Years of operation, area of work, organization type, mission statement
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Project Details</Text>
              <Text style={styles.infoCardText}>
                Completed and ongoing projects, type of beneficiaries, project locations
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Team & Resources</Text>
              <Text style={styles.infoCardText}>
                Number of employees, type of orientation, organizational structure
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Impact Metrics</Text>
              <Text style={styles.infoCardText}>
                Projects completed last FY, beneficiaries served, success stories
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Benefits of Our Platform</Text>
          <View style={styles.platformBenefits}>
            <Text style={styles.platformBenefit}>
              🔍 <Text style={styles.bold}>Visibility:</Text> Get discovered by CSR teams
              actively looking for implementation partners
            </Text>
            <Text style={styles.platformBenefit}>
              📊 <Text style={styles.bold}>Analytics:</Text> Track your project metrics
              and measure social impact effectively
            </Text>
            <Text style={styles.platformBenefit}>
              🤝 <Text style={styles.bold}>Networking:</Text> Connect with other NGOs
              and share best practices
            </Text>
            <Text style={styles.platformBenefit}>
              💼 <Text style={styles.bold}>Funding Opportunities:</Text> Access to
              verified CSR funding sources
            </Text>
          </View>
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Ready to Amplify Your Impact?</Text>
          <Text style={styles.ctaText}>
            Join our platform and connect with funders who share your vision.
          </Text>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push('/register' as any)}
          >
            <Text style={styles.registerButtonText}>Register Your NGO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Sidebar visible={sidebarVisible} onClose={() => setSidebarVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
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
  menuButton: { padding: 8 },
  menuIcon: { fontSize: 24, color: '#333' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#333', flex: 1, textAlign: 'center' },
  backButton: { padding: 8 },
  backIcon: { fontSize: 24, color: '#007AFF' },
  content: { flex: 1 },
  hero: { backgroundColor: '#FF9500', padding: 32, alignItems: 'center' },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 12 },
  heroSubtitle: { fontSize: 16, color: '#fff', textAlign: 'center' },
  section: { padding: 20, backgroundColor: '#fff', marginBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  sectionText: { fontSize: 16, color: '#666', lineHeight: 24, marginBottom: 16 },
  benefitsList: { marginTop: 12 },
  benefitItem: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-start' },
  bullet: { fontSize: 18, color: '#FF9500', marginRight: 12, fontWeight: 'bold' },
  benefitText: { flex: 1, fontSize: 15, color: '#666', lineHeight: 22 },
  reqList: { marginTop: 12 },
  reqItem: { fontSize: 15, color: '#666', lineHeight: 32, marginBottom: 8 },
  bold: { fontWeight: 'bold', color: '#333' },
  infoGrid: { marginTop: 12 },
  infoCard: { backgroundColor: '#f9f9f9', padding: 16, borderRadius: 8, marginBottom: 12 },
  infoCardTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  infoCardText: { fontSize: 14, color: '#666', lineHeight: 20 },
  platformBenefits: { marginTop: 12 },
  platformBenefit: { fontSize: 15, color: '#666', lineHeight: 28, marginBottom: 12 },
  ctaSection: { padding: 32, backgroundColor: '#fff', alignItems: 'center', marginBottom: 20 },
  ctaTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12, textAlign: 'center' },
  ctaText: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 24, lineHeight: 24 },
  registerButton: { backgroundColor: '#FF9500', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 25 },
  registerButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
