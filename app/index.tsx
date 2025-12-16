/**
 * Homepage - Main landing page with overview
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

export default function HomePage() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setSidebarVisible(true)}
          style={styles.menuButton}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ARISSAR</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content}>
        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Connecting Impact, Creating Change
          </Text>
          <Text style={styles.heroSubtitle}>
            Empowering social transformation through collaboration between
            beneficiaries, NGOs, and corporate social responsibility initiatives.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/register' as any)}
          >
            <Text style={styles.ctaButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>

        {/* Our Mission */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.sectionText}>
            ARISSAR aims to bridge the gap between those who need social impact
            services, organizations providing these services, and corporate entities
            looking to fulfill their CSR obligations. We create a transparent,
            efficient, and impactful ecosystem where every stakeholder can contribute
            to and benefit from social change.
          </Text>
        </View>

        {/* Our Purpose */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Purpose</Text>
          <View style={styles.purposeList}>
            <View style={styles.purposeItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.purposeText}>
                Enable direct connection between beneficiaries and service providers
              </Text>
            </View>
            <View style={styles.purposeItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.purposeText}>
                Provide transparency in fund allocation and project execution
              </Text>
            </View>
            <View style={styles.purposeItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.purposeText}>
                Facilitate compliance and reporting for CSR activities
              </Text>
            </View>
            <View style={styles.purposeItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.purposeText}>
                Measure and track social impact across all initiatives
              </Text>
            </View>
          </View>
        </View>

        {/* Stakeholder Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Who We Serve</Text>

          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/sib-description' as any)}
          >
            <Text style={styles.cardTitle}>
              Social Impact Beneficiaries (SIB)
            </Text>
            <Text style={styles.cardDescription}>
              Individuals and communities receiving social benefits and services.
              Track your benefits, rate your experiences, and share your journey
              of social transformation.
            </Text>
            <Text style={styles.cardLink}>Learn More →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/ngo-description' as any)}
          >
            <Text style={styles.cardTitle}>
              Non-Governmental Organizations (NGO)
            </Text>
            <Text style={styles.cardDescription}>
              Organizations working on the ground to deliver social impact.
              Manage projects, track beneficiaries, and showcase your impact
              to potential funders.
            </Text>
            <Text style={styles.cardLink}>Learn More →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/csr-description' as any)}
          >
            <Text style={styles.cardTitle}>
              Corporate Social Responsibility (CSR)
            </Text>
            <Text style={styles.cardDescription}>
              Corporate entities fulfilling their social obligations.
              Find verified NGO partners, track fund utilization, and measure
              the impact of your CSR initiatives.
            </Text>
            <Text style={styles.cardLink}>Learn More →</Text>
          </TouchableOpacity>
        </View>

        {/* Call to Action */}
        <View style={styles.section}>
          <View style={styles.finalCTA}>
            <Text style={styles.finalCTATitle}>
              Ready to Make an Impact?
            </Text>
            <Text style={styles.finalCTAText}>
              Join our platform today and be part of the social transformation
              movement.
            </Text>
            <TouchableOpacity
              style={styles.finalCTAButton}
              onPress={() => router.push('/register' as any)}
            >
              <Text style={styles.finalCTAButtonText}>Register Now</Text>
            </TouchableOpacity>
          </View>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  hero: {
    backgroundColor: '#007AFF',
    padding: 32,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  ctaButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  ctaButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  purposeList: {
    marginTop: 8,
  },
  purposeItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bullet: {
    fontSize: 20,
    color: '#007AFF',
    marginRight: 12,
  },
  purposeText: {
    flex: 1,
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  cardLink: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  finalCTA: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  finalCTATitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  finalCTAText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  finalCTAButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  finalCTAButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
