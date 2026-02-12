import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionHeader, Badge } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';

const WriteScreen = ({ navigation }) => {
  const drafts = [
    {
      id: 1,
      title: 'Untitled Book',
      cover: 'https://picsum.photos/200/300',
      chaptersCount: 1,
      lastUpdated: '8/4/2025',
      status: 'Draft'
    }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Write</Text>
      </View>

      {/* My Stories Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Stories</Text>
          <TouchableOpacity
            style={styles.newBookButton}
            onPress={() => navigation.navigate('EditBook')}
          >
            <Ionicons name="add" size={20} color={colors.white} />
            <Text style={styles.newBookText}>New Book</Text>
          </TouchableOpacity>
        </View>

        {/* Drafts Section */}
        <Text style={styles.subsectionTitle}>Drafts</Text>
        <ScrollView>
          {drafts.map(draft => (
            <TouchableOpacity
              key={draft.id}
              style={styles.draftItem}
              onPress={() => navigation.navigate('EditBook', { draft })}
            >
              <Image source={{ uri: draft.cover }} style={styles.draftCover} />
              <View style={styles.draftInfo}>
                <Text style={styles.draftTitle}>{draft.title}</Text>
                <View style={styles.draftDetails}>
                  <Text style={styles.draftText}>
                    {draft.chaptersCount} chapter • Last updated: {draft.lastUpdated}
                  </Text>
                </View>
                <View style={styles.draftStatusTag}>
                  <Ionicons name="document-outline" size={14} color={colors.textGray} />
                  <Text style={styles.draftStatusText}>{draft.status}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.statusBarPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerTitle: {
    ...typography.screenTitle,
  },
  section: {
    padding: spacing.lg,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.sectionTitle,
  },
  newBookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.pill,
  },
  newBookText: {
    color: colors.white,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  subsectionTitle: {
    ...typography.bodyBold,
    marginBottom: spacing.md,
    color: colors.textGray,
  },
  draftItem: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  draftCover: {
    width: 60,
    height: 90,
    borderRadius: borderRadius.sm,
  },
  draftInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  draftTitle: {
    ...typography.bodyBold,
    marginBottom: spacing.xs,
  },
  draftDetails: {
    marginBottom: spacing.sm,
  },
  draftText: {
    color: colors.textGray,
    ...typography.bodySmall,
  },
  draftStatusTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.divider,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
  },
  draftStatusText: {
    color: colors.textGray,
    ...typography.caption,
    marginLeft: spacing.xs,
  },
});

export default WriteScreen;
