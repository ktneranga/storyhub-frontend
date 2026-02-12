import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppLogo, SectionHeader, StatRow, Badge } from '../components';
import { colors, spacing, borderRadius, shadows } from '../theme';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const trendingStories = [
    {
      id: 't1',
      title: 'Midnight Chronicles',
      author: 'Sarah Black',
      cover: 'https://picsum.photos/200/304',
      reads: '245,890',
      likes: '89,700',
      parts: '20',
      genre: 'Fantasy',
      trending: '#1 in Fantasy',
      description: 'A dark fantasy epic where magic meets modern world.',
      completed: false,
      chapterCount: 20
    },
    {
      id: 't2',
      title: 'Heart of Steel',
      author: 'Robert Kane',
      cover: 'https://picsum.photos/200/305',
      reads: '198,450',
      likes: '76,300',
      parts: '25',
      genre: 'Sci-Fi',
      trending: '#2 in Sci-Fi',
      description: 'In a world of androids, one machine seeks humanity.',
      completed: false,
      chapterCount: 25
    },
    {
      id: 't3',
      title: 'Sweet Deception',
      author: 'Lisa Chen',
      cover: 'https://picsum.photos/200/306',
      reads: '176,780',
      likes: '65,400',
      parts: '18',
      genre: 'Romance',
      trending: '#1 in Romance',
      description: 'A romantic thriller about trust and betrayal.',
      completed: false,
      chapterCount: 18
    }
  ];

  const featuredStories = [
    {
      id: 1,
      title: 'The Last Summer',
      author: 'Emily Johnson',
      cover: 'https://picsum.photos/200/300',
      reads: '156,700',
      likes: '67,800',
      parts: '2',
      genre: 'Romance',
      description: 'A heartwarming romance about two childhood friends who reconnect during their last summer before college.',
      authorBio: 'Bestselling author of fantasy and romance novels. Lover of coffee and words.',
      completed: true,
      chapterCount: 2
    },
    {
      id: 2,
      title: 'Quantum Fate',
      author: 'Michael Chen',
      cover: 'https://picsum.photos/200/301',
      reads: '87,300',
      likes: '45,200',
      parts: '15',
      genre: 'Sci-Fi',
      description: 'In a world where quantum computing has made time travel possible, one scientist must make an impossible choice.',
      authorBio: 'Science fiction author with a PhD in Physics. Explorer of infinite possibilities.',
      completed: false,
      chapterCount: 15
    },
    {
      id: 3,
      title: 'Lost in Time',
      author: 'Emily Parker',
      cover: 'https://picsum.photos/200/302',
      reads: '78,900',
      likes: '34,500',
      parts: '12',
      genre: 'Adventure',
      description: 'An archaeologist discovers an ancient artifact that sends her on a globe-trotting adventure.',
      authorBio: 'Adventure enthusiast and historical fiction writer.',
      completed: false,
      chapterCount: 12
    },
    {
      id: 4,
      title: 'Neon Dreams',
      author: 'Alex Rivera',
      cover: 'https://picsum.photos/200/303',
      reads: '65,400',
      likes: '28,900',
      parts: '8',
      genre: 'Cyberpunk',
      description: 'In a neon-lit dystopian future, a hacker uncovers a conspiracy that could change everything.',
      authorBio: 'Cyberpunk enthusiast and tech journalist by day, author by night.',
      completed: false,
      chapterCount: 8
    }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <AppLogo size="small" />
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Ionicons name="search" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Genre Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        <TouchableOpacity style={[styles.filterButton, styles.filterButtonActive]}>
          <Text style={[styles.filterText, styles.filterTextActive]}>Fantasy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Romance</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Sci-Fi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Mystery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Adventure</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Horror</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Featured Stories */}
      <SectionHeader
        title="Featured Stories"
        actionText="View All"
        onActionPress={() => navigation.navigate('AllStories')}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.featuredContainer}
        decelerationRate="fast"
      >
        <View style={styles.gridContainer}>
          {featuredStories.map(story => (
            <TouchableOpacity
              key={story.id}
              style={styles.storyCard}
              onPress={() => navigation.navigate('BookDetail', { book: story })}
            >
              <Image source={{ uri: story.cover }} style={styles.storyCover} />
              <View style={styles.storyOverlay}>
                <View style={styles.storyInfo}>
                  <Text style={styles.storyTitle} numberOfLines={2}>{story.title}</Text>
                  <Text style={styles.storyAuthor} numberOfLines={1}>by {story.author}</Text>
                  <StatRow
                    stats={[
                      { icon: 'eye-outline', value: story.reads, label: 'reads' },
                      { icon: 'heart-outline', value: story.likes, label: 'likes' },
                    ]}
                    iconColor={colors.white}
                    textColor={colors.white}
                    style={styles.storyStats}
                  />
                  <Badge label={story.genre} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Trending Now */}
      <SectionHeader
        title="Trending Now"
        actionText="View All"
        onActionPress={() => navigation.navigate('AllStories', { filter: 'trending' })}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.trendingContainer}
      >
        {trendingStories.map(story => (
          <TouchableOpacity
            key={story.id}
            style={styles.trendingCard}
            onPress={() => navigation.navigate('BookDetail', { book: story })}
          >
            <Image source={{ uri: story.cover }} style={styles.trendingCover} />
            <View style={styles.trendingContent}>
              <Text style={styles.trendingBadge}>{story.trending}</Text>
              <Text style={styles.trendingTitle} numberOfLines={2}>{story.title}</Text>
              <Text style={styles.trendingAuthor} numberOfLines={1}>by {story.author}</Text>
              <StatRow
                stats={[
                  { icon: 'eye-outline', value: story.reads },
                  { icon: 'heart-outline', value: story.likes },
                ]}
                iconSize={12}
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  filterContainer: {
    paddingVertical: spacing.md,
    paddingLeft: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  filterButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: borderRadius.pill,
    backgroundColor: colors.chipInactive,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 14,
    color: colors.textGray,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.white,
  },
  featuredContainer: {
    paddingLeft: spacing.lg,
  },
  gridContainer: {
    flexDirection: 'row',
    padding: spacing.sm,
  },
  storyCard: {
    width: (width - 80) / 2,
    height: 240,
    marginRight: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  storyCover: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  storyOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: colors.overlay,
    padding: spacing.xl,
    justifyContent: 'flex-end',
  },
  storyInfo: {
    width: '100%',
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.xs,
    lineHeight: 22,
  },
  storyAuthor: {
    fontSize: 14,
    color: colors.white,
    marginBottom: spacing.sm,
    opacity: 0.9,
  },
  storyStats: {
    marginBottom: spacing.sm,
  },
  trendingContainer: {
    paddingLeft: spacing.lg,
    marginBottom: spacing.xxl,
  },
  trendingCard: {
    width: width * 0.6,
    marginRight: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    ...shadows.card,
  },
  trendingCover: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  trendingContent: {
    padding: spacing.md,
  },
  trendingBadge: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
    color: colors.textDark,
  },
  trendingAuthor: {
    fontSize: 14,
    color: colors.textGray,
    marginBottom: spacing.sm,
  },
});
