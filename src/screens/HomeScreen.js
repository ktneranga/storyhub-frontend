import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Story</Text>
          <Text style={[styles.logoText, styles.logoHighlight]}>Hub</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Ionicons name="search" size={24} color="#ff5722" />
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
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Stories</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AllStories')}>
          <Text style={styles.viewAllButton}>View All</Text>
        </TouchableOpacity>
      </View>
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
                  <View style={styles.storyStats}>
                    <View style={styles.statItem}>
                      <Ionicons name="eye-outline" size={14} color="#fff" />
                      <Text style={styles.statText}>{story.reads} reads</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="heart-outline" size={14} color="#fff" />
                      <Text style={styles.statText}>{story.likes} likes</Text>
                    </View>
                  </View>
                  <View style={styles.genreTag}>
                    <Text style={styles.genreText}>{story.genre}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

            {/* Trending Now */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AllStories', { filter: 'trending' })}>
          <Text style={styles.viewAllButton}>View All</Text>
        </TouchableOpacity>
      </View>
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
              <View style={styles.trendingStats}>
                <View style={styles.trendingStatItem}>
                  <Ionicons name="eye-outline" size={12} color="#666" />
                  <Text style={styles.trendingStatText}>{story.reads}</Text>
                </View>
                <View style={styles.trendingStatItem}>
                  <Ionicons name="heart-outline" size={12} color="#666" />
                  <Text style={styles.trendingStatText}>{story.likes}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  trendingContainer: {
    paddingLeft: 16,
    marginBottom: 24,
  },
  trendingCard: {
    width: width * 0.6,
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  trendingCover: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  trendingContent: {
    padding: 12,
  },
  trendingBadge: {
    color: '#ff5722',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  trendingAuthor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  trendingStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendingStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  trendingStatText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  logoHighlight: {
    color: '#ff5722',
    marginLeft: 4,
  },
  filterContainer: {
    paddingVertical: 12,
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  filterButtonActive: {
    backgroundColor: '#ff5722',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAllButton: {
    color: '#ff5722',
    fontSize: 14,
    fontWeight: '600',
  },
  featuredContainer: {
    paddingLeft: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    padding: 8,
  },
  storyCard: {
    width: (width - 80) / 2, // 2 columns with spacing
    height: 240,
    marginRight: 12,
    borderRadius: 12,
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    justifyContent: 'flex-end',
  },
  storyInfo: {
    width: '100%',
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
    lineHeight: 22,
  },
  storyAuthor: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
    opacity: 0.9,
  },
  storyStats: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  statText: {
    color: '#fff',
    marginLeft: 6,
    fontSize: 14,
  },
  genreTag: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  genreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
