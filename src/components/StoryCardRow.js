import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../theme';
import StatRow from './StatRow';
import Badge from './Badge';

const StoryCardRow = ({ story, onPress, showComments = true }) => {
  const stats = [
    { icon: 'eye-outline', value: story.reads },
    { icon: 'heart-outline', value: story.likes },
  ];

  if (showComments && story.comments) {
    stats.push({ icon: 'chatbubble-outline', value: story.comments });
  }

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: story.cover }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{story.title}</Text>
        <Text style={styles.author} numberOfLines={1}>by {story.author}</Text>
        <StatRow stats={stats} style={styles.stats} />
        <View style={styles.tags}>
          <Badge label={story.genre} />
          {story.completed && (
            <Badge label="Completed" variant="success" style={styles.tagSpacing} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    ...shadows.card,
    overflow: 'hidden',
    padding: spacing.md,
  },
  cover: {
    width: 90,
    height: 130,
    borderRadius: borderRadius.md,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  author: {
    fontSize: 14,
    color: colors.textGray,
    marginTop: spacing.xs,
  },
  stats: {
    marginTop: spacing.sm,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
  },
  tagSpacing: {
    marginLeft: spacing.sm,
  },
});

export default StoryCardRow;
