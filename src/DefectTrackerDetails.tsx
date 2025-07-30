import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

const DefectTrackerDetails = ({ onBack }: { onBack: () => void }) => {
  const [isNavigating, setIsNavigating] = useState(false);
  const [selectedProject, setSelectedProject] = useState('Defect Tracker');

  const projects = [
    'Defect Tracker', 'QA testing', 'project 1', 'Heart U', 'Dashboard testing',
    'JALI', 'Hello world', 'dashboard test', 'Defect Tracke'
  ];

  const handleBackPress = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    onBack();
    setTimeout(() => {
      setIsNavigating(false);
    }, 500);
  };

  // Defect data for each severity level
  const defectData = {
    high: {
      total: 123,
      reopen: 10,
      new: 28,
      open: 8,
      fixed: 6,
      closed: 68,
      rejected: 0,
      duplicate: 3
    },
    medium: {
      total: 239,
      reopen: 7,
      new: 93,
      open: 8,
      fixed: 4,
      closed: 124,
      rejected: 2,
      duplicate: 1
    },
    low: {
      total: 99,
      reopen: 1,
      new: 35,
      open: 0,
      fixed: 1,
      closed: 58,
      rejected: 1,
      duplicate: 3
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={[styles.backButton, isNavigating && styles.backButtonDisabled]}
        onPress={handleBackPress}
        disabled={isNavigating}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      {/* Project Selection Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Project Selection</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.projectTabs}>
          {projects.map((project, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.projectTab,
                selectedProject === project && styles.projectTabActive
              ]}
              onPress={() => setSelectedProject(project)}
            >
              <Text style={[
                styles.projectTabText,
                selectedProject === project && styles.projectTabTextActive
              ]}>
                {project}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Project Title and Status */}
      <View style={styles.projectHeader}>
        <Text style={styles.projectTitle}>Defect Tracker</Text>
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>High Risk</Text>
          </View>
        </View>
      </View>

      {/* Defect Severity Breakdown */}
      <Text style={styles.sectionTitle}>Defect Severity Breakdown</Text>

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.cardsContainer}>
          {/* High Severity Card */}
          <View style={[styles.severityCard, styles.highCard]}>
            <Text style={[styles.cardTitle, styles.highTitle]}>Defects on High</Text>
            <Text style={styles.cardTotal}>Total: {defectData.high.total}</Text>

            <View style={styles.statusList}>
              <Text style={[styles.statusItem, styles.redText]}>● REOPEN {defectData.high.reopen}</Text>
              <Text style={[styles.statusItem, styles.blueText]}>● NEW {defectData.high.new}</Text>
              <Text style={[styles.statusItem, styles.yellowText]}>● OPEN {defectData.high.open}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● FIXED {defectData.high.fixed}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● CLOSED {defectData.high.closed}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● REJECTED {defectData.high.rejected}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● DUPLICATE {defectData.high.duplicate}</Text>
            </View>

            <TouchableOpacity style={styles.viewChartButton}>
              <Text style={styles.viewChartText}>View Chart</Text>
            </TouchableOpacity>
          </View>

          {/* Medium Severity Card */}
          <View style={[styles.severityCard, styles.mediumCard]}>
            <Text style={[styles.cardTitle, styles.mediumTitle]}>Defects on Medium</Text>
            <Text style={styles.cardTotal}>Total: {defectData.medium.total}</Text>

            <View style={styles.statusList}>
              <Text style={[styles.statusItem, styles.redText]}>● REOPEN {defectData.medium.reopen}</Text>
              <Text style={[styles.statusItem, styles.blueText]}>● NEW {defectData.medium.new}</Text>
              <Text style={[styles.statusItem, styles.yellowText]}>● OPEN {defectData.medium.open}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● FIXED {defectData.medium.fixed}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● CLOSED {defectData.medium.closed}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● REJECTED {defectData.medium.rejected}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● DUPLICATE {defectData.medium.duplicate}</Text>
            </View>

            <TouchableOpacity style={styles.viewChartButton}>
              <Text style={styles.viewChartText}>View Chart</Text>
            </TouchableOpacity>
          </View>

          {/* Low Severity Card */}
          <View style={[styles.severityCard, styles.lowCard]}>
            <Text style={[styles.cardTitle, styles.lowTitle]}>Defects on Low</Text>
            <Text style={styles.cardTotal}>Total: {defectData.low.total}</Text>

            <View style={styles.statusList}>
              <Text style={[styles.statusItem, styles.redText]}>● REOPEN {defectData.low.reopen}</Text>
              <Text style={[styles.statusItem, styles.blueText]}>● NEW {defectData.low.new}</Text>
              <Text style={[styles.statusItem, styles.yellowText]}>● OPEN {defectData.low.open}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● FIXED {defectData.low.fixed}</Text>
              <Text style={[styles.statusItem, styles.greenText]}>● CLOSED {defectData.low.closed}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● REJECTED {defectData.low.rejected}</Text>
              <Text style={[styles.statusItem, styles.grayText]}>● DUPLICATE {defectData.low.duplicate}</Text>
            </View>

            <TouchableOpacity style={styles.viewChartButton}>
              <Text style={styles.viewChartText}>View Chart</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Analytics Dashboard Section */}
        <View style={styles.analyticsSection}>
          {/* Top Row - Key Metrics */}
          <View style={styles.metricsRow}>
            {/* Defect Density Card */}
            <View style={styles.metricCard}>
              <Text style={styles.metricTitle}>Defect Density</Text>
              <View style={styles.gaugeContainer}>
                <View style={styles.gaugeBackground}>
                  <View style={[styles.gaugeSegment, styles.gaugeSegmentGreen]} />
                  <View style={[styles.gaugeSegment, styles.gaugeSegmentYellow]} />
                  <View style={[styles.gaugeSegment, styles.gaugeSegmentRed]} />
                </View>
                <View style={styles.gaugePointer} />
                <Text style={styles.gaugeValue}>18.92</Text>
                <Text style={styles.gaugeLabel}>Defect Density:</Text>
                <View style={styles.gaugeNumbers}>
                  <Text style={styles.gaugeNumber}>0</Text>
                  <Text style={styles.gaugeNumber}>7</Text>
                  <Text style={styles.gaugeNumber}>10</Text>
                </View>
              </View>
            </View>

            {/* Defect Severity Index Card */}
            <View style={styles.metricCard}>
              <Text style={styles.metricTitle}>Defect Severity Index</Text>
              <View style={styles.severityContainer}>
                <View style={styles.severityScale}>
                  <Text style={styles.scaleLabel}>100</Text>
                  <Text style={styles.scaleLabel}>75</Text>
                  <Text style={styles.scaleLabel}>50</Text>
                  <Text style={styles.scaleLabel}>25</Text>
                  <Text style={styles.scaleLabel}>0</Text>
                </View>
                <View style={styles.severityBar}>
                  <View style={[styles.severityFill, styles.severityFillHeight]} />
                </View>
                <Text style={styles.severityValue}>44.9</Text>
              </View>
              <Text style={styles.severityDescription}>
                Weighted severity score (higher = more severe defects)
              </Text>
            </View>

            {/* Defect to Remark Ratio Card */}
            <View style={styles.metricCard}>
              <Text style={styles.metricTitle}>Defect to Remark Ratio</Text>
              <View style={styles.ratioContainer}>
                <Text style={styles.ratioValue}>Invalid defect to remark ratio data</Text>
              </View>
            </View>
          </View>

          {/* Bottom Row - Pie Charts */}
          <View style={styles.chartsRow}>
            {/* Defects Reopened Multiple Times */}
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Defects Reopened Multiple Times</Text>
              <View style={styles.pieChartContainer}>
                <View style={styles.pieChart}>
                  {/* Blue segment (majority) */}
                  <View style={[styles.pieSegment, styles.pieSegmentBlue]} />
                  {/* Yellow segment (small) */}
                  <View style={[styles.pieSegmentSmall, styles.pieSegmentSmallYellow]} />
                </View>
              </View>
            </View>

            {/* Defect Distribution by Type */}
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Defect Distribution by Type</Text>
              <View style={styles.pieChartContainer}>
                <View style={styles.pieChart}>
                  {/* Blue segment (largest) */}
                  <View style={[styles.pieSegment, styles.pieSegmentBlue]} />
                  {/* Red segment */}
                  <View style={[styles.pieSegmentOverlay, styles.pieSegmentRed]} />
                  {/* Green segment */}
                  <View style={[styles.pieSegmentOverlay, styles.pieSegmentGreenOverlay]} />
                  {/* Yellow segment */}
                  <View style={[styles.pieSegmentOverlay, styles.pieSegmentYellowOverlay]} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16
  },
  // Back button
  backButton: {
    alignSelf: 'flex-end',
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  backButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
  backButtonDisabled: {
    opacity: 0.5,
  },
  // Header section
  headerContainer: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  projectTabs: {
    marginBottom: 16,
  },
  projectTab: {
    backgroundColor: '#e5e7eb',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  projectTabActive: {
    backgroundColor: '#3b82f6',
  },
  projectTabText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  projectTabTextActive: {
    color: '#fff',
  },
  // Project header
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  projectTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  statusBadge: {
    backgroundColor: '#fca5a5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  statusText: {
    color: '#991b1b',
    fontSize: 12,
    fontWeight: '600',
  },
  // Section title
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  // Scroll container
  scrollContainer: {
    flex: 1,
  },
  // Cards container
  cardsContainer: {
    flexDirection: 'row',
    gap: 16,
    paddingBottom: 20,
  },
  // Severity cards
  severityCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  highCard: {
    borderColor: '#ef4444',
  },
  mediumCard: {
    borderColor: '#f59e0b',
  },
  lowCard: {
    borderColor: '#10b981',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  highTitle: {
    color: '#ef4444',
  },
  mediumTitle: {
    color: '#f59e0b',
  },
  lowTitle: {
    color: '#10b981',
  },
  cardTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  statusList: {
    marginBottom: 16,
  },
  statusItem: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '500',
  },
  redText: {
    color: '#ef4444',
  },
  blueText: {
    color: '#3b82f6',
  },
  yellowText: {
    color: '#f59e0b',
  },
  greenText: {
    color: '#10b981',
  },
  grayText: {
    color: '#6b7280',
  },
  viewChartButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  viewChartText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  // Analytics section styles
  analyticsSection: {
    marginTop: 24,
    paddingBottom: 20,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  metricTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  // Gauge styles
  gaugeContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  gaugeBackground: {
    width: 120,
    height: 60,
    borderRadius: 60,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
    flexDirection: 'row',
    marginBottom: 8,
  },
  gaugeSegment: {
    flex: 1,
    height: '100%',
  },
  gaugeSegmentGreen: {
    backgroundColor: '#10b981',
  },
  gaugeSegmentYellow: {
    backgroundColor: '#f59e0b',
  },
  gaugeSegmentRed: {
    backgroundColor: '#ef4444',
  },
  gaugePointer: {
    position: 'absolute',
    top: 45,
    left: 85,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#374151',
  },
  gaugeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ef4444',
    marginBottom: 4,
  },
  gaugeLabel: {
    fontSize: 12,
    color: '#1f2937',
    fontWeight: '600',
    marginBottom: 8,
  },
  gaugeNumbers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
  gaugeNumber: {
    fontSize: 12,
    color: '#6b7280',
  },
  // Severity index styles
  severityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  severityScale: {
    alignItems: 'flex-end',
  },
  scaleLabel: {
    fontSize: 10,
    color: '#6b7280',
    marginBottom: 8,
  },
  severityBar: {
    width: 40,
    height: 100,
    backgroundColor: '#e5e7eb',
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  severityFill: {
    backgroundColor: '#f59e0b',
    borderRadius: 20,
  },
  severityFillHeight: {
    height: '45%',
  },
  severityValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f59e0b',
    marginLeft: 16,
  },
  severityDescription: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 12,
  },
  // Ratio styles
  ratioContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
  },
  ratioValue: {
    fontSize: 14,
    color: '#ef4444',
    textAlign: 'center',
  },
  // Charts row
  chartsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  chartCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  pieChartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pieChart: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3b82f6',
    position: 'relative',
    overflow: 'hidden',
  },
  pieSegment: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },
  pieSegmentBlue: {
    backgroundColor: '#3b82f6',
  },
  pieSegmentSmall: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  pieSegmentSmallYellow: {
    backgroundColor: '#f59e0b',
  },
  pieSegmentOverlay: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  pieSegmentRed: {
    backgroundColor: '#ef4444',
    top: 0,
    right: 0,
  },
  pieSegmentGreenOverlay: {
    backgroundColor: '#10b981',
    bottom: 0,
    right: 0,
  },
  pieSegmentYellowOverlay: {
    backgroundColor: '#f59e0b',
    bottom: 0,
    left: 30,
    width: 30,
    height: 30,
    borderRadius: 15,
  },
});

export default DefectTrackerDetails;
