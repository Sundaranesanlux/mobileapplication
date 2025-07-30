import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

type Project = {
  name: string;
  risk: string;
  color: string;
};

type RouteParams = {
  project: Project;
};

const OverviewScreen = () => {
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const project = (route.params as any)?.project;

  if (!project) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>No project data found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project Overview</Text>
      <View style={[styles.card, { backgroundColor: project.color }]}>
        <Text style={styles.projectName}>{project.name}</Text>
        <Text style={styles.projectRisk}>{project.risk}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6f8',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#2563eb',
  },
  card: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    minWidth: 220,
  },
  projectName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  projectRisk: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    fontSize: 18,
    color: '#ef4444',
    fontWeight: 'bold',
  },
});

export default OverviewScreen;
