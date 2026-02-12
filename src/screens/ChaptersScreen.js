import React, { useState, useMemo } from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity, Text, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, Badge } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';

export default function ChaptersScreen({ route, navigation }) {
  const { book } = route.params;
  const [sortType, setSortType] = useState('newest');
  const [showSortOptions, setShowSortOptions] = useState(false);

  const chaptersData = [
    {
      id: 1,
      title: 'A New Beginning',
      description: 'Sarah arrives at her grandmother\'s beach house, where memories of past summers flood back.',
      wordCount: 2500,
      lastUpdated: '2 days ago',
      status: 'Published'
    },
    {
      id: 2,
      title: 'Old Friends',
      description: 'An unexpected encounter with her childhood friend Mike brings both joy and complicated feelings.',
      wordCount: 2800,
      lastUpdated: '1 day ago',
      status: 'Published'
    },
    {
      id: 3,
      title: 'Summer Nights',
      description: 'The annual beach bonfire party becomes a turning point in Sarah and Mike\'s relationship.',
      wordCount: 3000,
      lastUpdated: '12 hours ago',
      status: 'Published'
    },
    {
      id: 4,
      title: 'Secrets Revealed',
      description: 'A hidden letter in the attic reveals a family secret that changes everything.',
      wordCount: 2700,
      lastUpdated: '6 hours ago',
      status: 'Draft'
    }
  ];

  const sortOptions = [
    { key: 'newest', label: 'Newest First' },
    { key: 'oldest', label: 'Oldest First' },
    { key: 'wordCount', label: 'Word Count' },
  ];

  const sortedData = useMemo(() => {
    const sorted = [...chaptersData];
    switch (sortType) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.lastUpdated) - new Date(b.lastUpdated));
      case 'wordCount':
        return sorted.sort((a, b) => b.wordCount - a.wordCount);
      default:
        return sorted;
    }
  }, [sortType]);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Chapters"
        onBackPress={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity style={styles.sortButton} onPress={() => setShowSortOptions(true)}>
            <Ionicons name="filter-outline" size={24} color={colors.black} />
          </TouchableOpacity>
        }
      />

      {/* Sort Options Modal */}
      <Modal
        transparent
        visible={showSortOptions}
        animationType="fade"
        onRequestClose={() => setShowSortOptions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSortOptions(false)}
        >
          <View style={styles.sortModal}>
            <Text style={styles.sortTitle}>Sort Chapters By</Text>
            {sortOptions.map(option => (
              <TouchableOpacity
                key={option.key}
                style={[styles.sortOption, sortType === option.key && styles.selectedSort]}
                onPress={() => {
                  setSortType(option.key);
                  setShowSortOptions(false);
                }}
              >
                <Text style={[styles.sortText, sortType === option.key && styles.selectedSortText]}>
                  {option.label}
                </Text>
                {sortType === option.key && (
                  <Ionicons name="checkmark" size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Sort Info */}
      <View style={styles.sortInfo}>
        <Text style={styles.sortInfoText}>
          Sorted by: {sortOptions.find(o => o.key === sortType)?.label}
        </Text>
      </View>

      <FlatList
        data={sortedData}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chapterItem}
            onPress={() => navigation.navigate('ReadBook', { book, initialChapter: item.id })}
          >
            <View style={styles.chapterInfo}>
              <View style={styles.chapterHeader}>
                <Text style={styles.chapterNumber}>Chapter {item.id}</Text>
                <Badge
                  label={item.status}
                  variant={item.status === 'Published' ? 'success' : 'warning'}
                />
              </View>
              <Text style={styles.chapterTitle}>{item.title}</Text>
              <Text style={styles.chapterDescription} numberOfLines={2}>
                {item.description}
              </Text>
              <View style={styles.chapterMeta}>
                <Text style={styles.metaText}>{item.wordCount} words</Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>{item.lastUpdated}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  sortButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: spacing.lg,
  },
  chapterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  chapterInfo: {
    flex: 1,
    marginRight: spacing.lg,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  chapterNumber: {
    ...typography.bodySmallBold,
    color: colors.textGray,
  },
  chapterTitle: {
    ...typography.heading,
    marginBottom: spacing.xs,
    color: colors.textDark,
  },
  chapterDescription: {
    ...typography.bodySmall,
    color: colors.textGray,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  chapterMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  metaDot: {
    ...typography.caption,
    color: colors.textMuted,
    marginHorizontal: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sortModal: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.tag,
    padding: spacing.xl,
    width: '80%',
    maxWidth: 300,
  },
  sortTitle: {
    ...typography.heading,
    fontWeight: 'bold',
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
  },
  selectedSort: {
    backgroundColor: colors.primaryLight,
  },
  sortText: {
    ...typography.body,
    color: colors.textDark,
  },
  selectedSortText: {
    color: colors.primary,
    fontWeight: '500',
  },
  sortInfo: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  sortInfoText: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
});
