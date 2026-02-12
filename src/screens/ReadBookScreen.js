import React, { useState } from 'react';
import {
  StyleSheet, View, ScrollView, TouchableOpacity, Text, SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';

export default function ReadBookScreen({ route, navigation }) {
  const { book, initialChapter } = route.params;
  const [currentChapter, setCurrentChapter] = useState(initialChapter);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const chaptersCount = parseInt(book.chapters) || 0;

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const chapterContent = `Chapter ${currentChapter}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.`;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{book.title}</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="settings-outline" size={24} color={colors.black} />
        </TouchableOpacity>
      </View>

      {/* Chapter Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.chapterHeader}>
          <Text style={styles.chapterTitle}>Chapter {currentChapter}</Text>
          <TouchableOpacity onPress={toggleBookmark} style={styles.chapterBookmark}>
            <Ionicons
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={24}
              color={isBookmarked ? colors.primary : colors.textGray}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.chapterText}>{chapterContent.split('\n').slice(1).join('\n')}</Text>
      </ScrollView>

      {/* Navigation Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.navButton, currentChapter === 1 && styles.disabledButton]}
          onPress={() => setCurrentChapter(prev => Math.max(1, prev - 1))}
          disabled={currentChapter === 1}
        >
          <Ionicons name="chevron-back" size={24} color={currentChapter === 1 ? colors.disabled : colors.black} />
          <Text style={[styles.navText, currentChapter === 1 && styles.disabledText]}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Chapters', { book })}>
          <Text style={styles.chapterIndicator}>
            Chapter {currentChapter} of {chaptersCount}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, currentChapter === chaptersCount && styles.disabledButton]}
          onPress={() => setCurrentChapter(prev => Math.min(chaptersCount, prev + 1))}
          disabled={currentChapter === chaptersCount}
        >
          <Text style={[styles.navText, currentChapter === chaptersCount && styles.disabledText]}>Next</Text>
          <Ionicons name="chevron-forward" size={24} color={currentChapter === chaptersCount ? colors.disabled : colors.black} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    height: 56,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    ...typography.bodyBold,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.xl,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  chapterTitle: {
    ...typography.screenTitle,
    color: colors.textDark,
  },
  chapterBookmark: {
    padding: spacing.sm,
  },
  chapterText: {
    ...typography.body,
    lineHeight: 24,
    color: colors.textDark,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navText: {
    ...typography.body,
    color: colors.black,
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: colors.disabled,
  },
  chapterIndicator: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
});
