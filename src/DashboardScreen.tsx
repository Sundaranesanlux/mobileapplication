import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable
} from 'react-native';
import DefectTrackerDetails from './DefectTrackerDetails';

const stats = [
  { label: 'High Risk Projects', value: 2, desc: 'Immediate attention required', color: '#ef4444', icon: '❗' },
  { label: 'Medium Risk Projects', value: 1, desc: 'Monitor progress closely', color: '#facc15', icon: '⏰' },
  { label: 'Low Risk Projects', value: 12, desc: 'Stable and on track', color: '#22c55e', icon: '✔️' },
];

const projects = [
  { name: 'Defect Tracker', risk: 'Medium Risk', color: '#facc15' },
  { name: 'QA testing', risk: 'Low Risk', color: '#22c55e' },
  { name: 'project 1', risk: 'Low Risk', color: '#22c55e' },
  { name: 'Heart', risk: 'Low Risk', color: '#22c55e' },
  { name: 'Dashbord testing', risk: 'High Risk', color: '#ef4444' },
  { name: 'JALI', risk: 'Low Risk', color: '#22c55e' },
  { name: 'Hello world', risk: 'Low Risk', color: '#22c55e' },
  { name: 'dashboard', risk: 'High Risk', color: '#ef4444' },
  { name: 'Defect Tracker', risk: 'Low Risk', color: '#22c55e' },
  { name: 'test dashboard', risk: 'High Risk', color: '#ef4444' },
  { name: 'project 1', risk: 'Low Risk', color: '#22c55e' },
];

const riskFilters = [
  { label: 'All Projects', value: 'all', color: '#2563eb' },
  { label: 'High Risk', value: 'High Risk', color: '#ef4444' },
  { label: 'Medium Risk', value: 'Medium Risk', color: '#facc15' },
  { label: 'Low Risk', value: 'Low Risk', color: '#22c55e' },
];



const DashboardScreen = () => {
  const today = new Date().toLocaleDateString();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showDetails, setShowDetails] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const filteredProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((p) => p.risk === selectedFilter);

  const handleCirclePress = (proj: typeof projects[0]) => {
    // Prevent multiple rapid clicks
    if (isNavigating) return;

    if (proj.name === 'Defect Tracker') {
      setIsNavigating(true);
      setShowDetails(true);

      // Reset navigation flag after a short delay
      setTimeout(() => {
        setIsNavigating(false);
      }, 500);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {!showDetails ? (
        <>
          {/* Header */}
          <View style={styles.headerBar}>
            <Text style={styles.appTitle}>DefectTracker Pro</Text>
            <Text style={styles.appSubtitle}>Project Management Suite</Text>
          </View>
            <ScrollView style={styles.container}>
              {/* Greeting and Date */}
              <Text style={styles.greeting}>Welcome back!</Text>
              <Text style={styles.date}>{today}</Text>
              {/* Stats */}
              <Text style={styles.header}>Project Status Insights</Text>
              <View style={styles.statsRow}>
                {stats.map((stat, idx) => (
                  <View key={idx} style={[styles.statCard, { borderColor: stat.color }, styles.shadow]}>
                    <Text style={{ fontSize: 32 }}>{stat.icon}</Text>
                    <Text style={[styles.statLabel, { color: stat.color }]}>{stat.label}</Text>
                    <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
                    <Text style={styles.statDesc}>{stat.desc}</Text>
                  </View>
                ))}
              </View>
              {/* Projects */}
              <Text style={styles.subHeader}>All Projects</Text>
              <View style={styles.filterRow}>
                <Text style={styles.filterLabel}>Filter by severity:</Text>
                {riskFilters.map((filter) => (
                  <TouchableOpacity
                    key={filter.value}
                    style={[
                      styles.filterBtn,
                      selectedFilter === filter.value && { backgroundColor: filter.color },
                    ]}
                    onPress={() => setSelectedFilter(filter.value)}
                  >
                    <Text
                      style={[
                        styles.filterBtnText,
                        selectedFilter === filter.value && { color: '#fff' },
                      ]}
                    >
                      {filter.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.projectsGrid}>
                {filteredProjects.map((proj, idx) => (
                  <View key={idx} style={styles.projectCircleContainer}>
                    <Pressable
                      onPress={() => handleCirclePress(proj)}
                      disabled={isNavigating}
                      style={({ pressed }) => [
                        { opacity: pressed || isNavigating ? 0.7 : 1 }
                      ]}
                    >
                      <View style={[styles.projectCircle, { backgroundColor: proj.color }]}>
                        <Text style={styles.projectIcon}>
                          {proj.risk === 'High Risk' && '❗'}
                          {proj.risk === 'Medium Risk' && '⏰'}
                          {proj.risk === 'Low Risk' && '✔️'}
                        </Text>
                        <Text style={styles.projectName}>{proj.name}</Text>
                        <Text style={styles.projectRisk}>{proj.risk}</Text>
                      </View>
                    </Pressable>
                  </View>
                ))}
              </View>
            </ScrollView>
          </>
        ) : (
          <DefectTrackerDetails onBack={() => {
            if (!isNavigating) {
              setIsNavigating(true);
              setShowDetails(false);
              setTimeout(() => {
                setIsNavigating(false);
              }, 500);
            }
          }} />
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerBar: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    alignItems: 'flex-start',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 2,
  },
  appSubtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 2,
  },
  container: { flex: 1, backgroundColor: '#f4f6f8', padding: 16 },
  greeting: { fontSize: 18, fontWeight: '600', marginTop: 8, textAlign: 'center', color: '#333' },
  date: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 8 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    marginHorizontal: 4,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    minWidth: 110,
    maxWidth: 180,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  statValue: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 14, fontWeight: '600', marginBottom: 2, textAlign: 'center' },
  statDesc: { fontSize: 12, color: '#555', textAlign: 'center' },
  subHeader: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, marginTop: 8 },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  filterLabel: {
    fontSize: 15,
    color: '#555',
    marginRight: 8,
    fontWeight: '500',
  },
  filterBtn: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  filterBtnText: {
    color: '#2563eb',
    fontWeight: '600',
    fontSize: 14,
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 16,
  },
  projectCircleContainer: {
    alignItems: 'center',
    margin: 12,
    width: 160,
  },
  projectCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 3,
    position: 'relative',
  },
  projectIcon: { fontSize: 36, color: '#fff', marginBottom: 8 },
  projectName: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
    marginBottom: 4,
  },
  projectRisk: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: '#fff',
    opacity: 0.9,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 260,
    elevation: 6,
  },
  closeBtn: {
    marginTop: 16,
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
});

export default DashboardScreen;