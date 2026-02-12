import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton, SectionHeader } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';

export default function ProfileScreen() {
  const activities = [
    { id: 1, type: 'chapter', title: 'The Crystal Kingdom', time: '2 days ago' },
    { id: 2, type: 'like', title: 'Quantum Paradox', time: '5 days ago' },
    { id: 3, type: 'write', title: 'Untitled Book', time: '1 week ago' }
  ];

  const activityIcons = {
    chapter: { icon: 'book-outline', bg: colors.purple },
    like: { icon: 'heart-outline', bg: colors.primary },
    write: { icon: 'create-outline', bg: colors.success },
  };

  const activityLabels = {
    chapter: 'You published a new chapter in ',
    like: 'You liked ',
    write: 'You started writing ',
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.profileImage}
        />
        <Text style={styles.username}>You</Text>
        <Text style={styles.bio}>An aspiring author with a passion for storytelling.</Text>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {[
            { value: '0', label: 'Books' },
            { value: '124', label: 'Followers' },
            { value: '87', label: 'Following' },
          ].map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              <Text style={styles.statNumber}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <PrimaryButton
          title="Edit Profile"
          onPress={() => {}}
          fullWidth
          style={styles.editButton}
        />
      </View>

      {/* Activity Section */}
      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Activity</Text>
        {activities.map(activity => {
          const config = activityIcons[activity.type];
          return (
            <View key={activity.id} style={styles.activityItem}>
              <View style={[styles.activityIcon, { backgroundColor: config.bg }]}>
                <Ionicons name={config.icon} size={20} color={colors.white} />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  {activityLabels[activity.type]}
                  <Text style={styles.activityHighlight}>{activity.title}</Text>
                </Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.statusBarPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerTitle: {
    ...typography.screenTitle,
  },
  profileSection: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.circle,
    marginBottom: spacing.lg,
  },
  username: {
    ...typography.screenTitle,
    marginBottom: spacing.sm,
  },
  bio: {
    ...typography.body,
    color: colors.textGray,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: spacing.xl,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    ...typography.sectionTitle,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
  editButton: {
    borderRadius: borderRadius.pill + 4,
  },
  activitySection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.lg,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    ...typography.body,
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  activityHighlight: {
    fontWeight: '600',
  },
  activityTime: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
});
