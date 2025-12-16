/**
 * CSR Description Page
 */
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Sidebar } from '@/components/Sidebar';

export default function CSRDescriptionPage() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSidebarVisible(true)} style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CSR</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Corporate Social Responsibility</Text>
          <Text style={styles.heroSubtitle}>
            Make Your CSR Initiatives Count
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CSR Platform for Corporates</Text>
          <Text style={styles.sectionText}>
            Our platform helps corporate entities fulfill their CSR obligations
            effectively, transparently, and with measurable impact. Connect with
            verified NGO partners and track every rupee spent on social initiatives.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Our Platform?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Access to verified and credible NGO partners
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Complete transparency in fund utilization
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Real-time tracking of project progress
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Automated compliance reporting
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Direct beneficiary feedback and impact measurement
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.bullet}>✓</Text>
              <Text style={styles.benefitText}>
                Simplified CSR committee management
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We Need From You</Text>
          <Text style={styles.sectionText}>
            To ensure proper CSR compliance and reporting, we collect:
          </Text>
          <View style={styles.reqList}>
            <Text style={styles.reqItem}>
              📋 <Text style={styles.bold}>CSR Policy Document</Text> - Your approved CSR policy
            </Text>
            <Text style={styles.reqItem}>
              👥 <Text style={styles.bold}>CSR Committee Details</Text> - Head, Directors, Board & Committee Members
            </Text>
            <Text style={styles.reqItem}>
              📊 <Text style={styles.bold}>Financial Reports</Text> - Last FY report and CSR report
            </Text>
            <Text style={styles.reqItem}>
              💰 <Text style={styles.bold}>Fund Allocation Details</Text> - Total allocated, spent, and unspent funds
            </Text>
            <Text style={styles.reqItem}>
              🤝 <Text style={styles.bold}>Partnership Information</Text> - Partner type and project details
            </Text>
            <Text style={styles.reqItem}>
              📈 <Text style={styles.bold}>IT Returns</Text> - Filed returns for past FY
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CSR Compliance Made Easy</Text>
          <View style={styles.complianceGrid}>
            <View style={styles.complianceCard}>
              <Text style={styles.complianceTitle}>🔄 Automated Reporting</Text>
              <Text style={styles.complianceText}>
                Generate CSR reports automatically with all required compliance information
              </Text>
            </View>
            <View style={styles.complianceCard}>
              <Text style={styles.complianceTitle}>💼 Committee Management</Text>
              <Text style={styles.complianceText}>
                Manage your CSR committee members and their roles in one place
              </Text>
            </View>
            <View style={styles.complianceCard}>
              <Text style={styles.complianceTitle}>📊 Financial Tracking</Text>
              <Text style={styles.complianceText}>
                Track allocated, spent, and unspent funds with detailed breakdowns
              </Text>
            </View>
            <View style={styles.complianceCard}>
              <Text style={styles.complianceTitle}>🎯 Impact Measurement</Text>
              <Text style={styles.complianceText}>
                Measure social impact with cost per beneficiary and unit delivery metrics
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fund Utilization Tracking</Text>
          <Text style={styles.sectionText}>
            Monitor and manage your CSR spending with detailed insights:
          </Text>
          <View style={styles.trackingList}>
            <Text style={styles.trackingItem}>• Total funds allocated vs spent</Text>
            <Text style={styles.trackingItem}>• Unspent funds management</Text>
            <Text style={styles.trackingItem}>• Funds transferred to special account</Text>
            <Text style={styles.trackingItem}>• Project-wise cost estimates and tenure</Text>
            <Text style={styles.trackingItem}>• Overhead calculations</Text>
            <Text style={styles.trackingItem}>• Quarterly financial summaries</Text>
            <Text style={styles.trackingItem}>• Cost per beneficiary analysis</Text>
            <Text style={styles.trackingItem}>• Cost per unit of delivery</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Platform Benefits</Text>
          <View style={styles.platformBenefits}>
            <Text style={styles.platformBenefit}>
              ✅ <Text style={styles.bold}>Verified Partners:</Text> Work only with
              registered and verified NGOs
            </Text>
            <Text style={styles.platformBenefit}>
              🔍 <Text style={styles.bold}>Transparency:</Text> Track every rupee from
              allocation to impact
            </Text>
            <Text style={styles.platformBenefit}>
              📱 <Text style={styles.bold}>Real-time Updates:</Text> Get live updates on
              project progress and utilization
            </Text>
            <Text style={styles.platformBenefit}>
              📈 <Text style={styles.bold}>Impact Reports:</Text> Comprehensive reports
              showing actual social impact
            </Text>
            <Text style={styles.platformBenefit}>
              ⚖️ <Text style={styles.bold}>Compliance:</Text> Automated compliance with
              Companies Act CSR requirements
            </Text>
          </View>
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Ready to Transform Your CSR?</Text>
          <Text style={styles.ctaText}>
            Join our platform and make your corporate social responsibility more
            effective, transparent, and impactful.
          </Text>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push('/register' as any)}
          >
            <Text style={styles.registerButtonText}>Register Your Organization</Text>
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
  hero: { backgroundColor: '#5856D6', padding: 32, alignItems: 'center' },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 12 },
  heroSubtitle: { fontSize: 16, color: '#fff', textAlign: 'center' },
  section: { padding: 20, backgroundColor: '#fff', marginBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  sectionText: { fontSize: 16, color: '#666', lineHeight: 24, marginBottom: 16 },
  benefitsList: { marginTop: 12 },
  benefitItem: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-start' },
  bullet: { fontSize: 18, color: '#5856D6', marginRight: 12, fontWeight: 'bold' },
  benefitText: { flex: 1, fontSize: 15, color: '#666', lineHeight: 22 },
  reqList: { marginTop: 12 },
  reqItem: { fontSize: 15, color: '#666', lineHeight: 32, marginBottom: 8 },
  bold: { fontWeight: 'bold', color: '#333' },
  complianceGrid: { marginTop: 12 },
  complianceCard: { backgroundColor: '#f9f9f9', padding: 16, borderRadius: 8, marginBottom: 12 },
  complianceTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  complianceText: { fontSize: 14, color: '#666', lineHeight: 20 },
  trackingList: { marginTop: 12 },
  trackingItem: { fontSize: 15, color: '#666', lineHeight: 26 },
  platformBenefits: { marginTop: 12 },
  platformBenefit: { fontSize: 15, color: '#666', lineHeight: 28, marginBottom: 12 },
  ctaSection: { padding: 32, backgroundColor: '#fff', alignItems: 'center', marginBottom: 20 },
  ctaTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12, textAlign: 'center' },
  ctaText: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 24, lineHeight: 24 },
  registerButton: { backgroundColor: '#5856D6', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 25 },
  registerButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
