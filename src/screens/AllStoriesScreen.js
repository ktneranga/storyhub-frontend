import React from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AllStoriesScreen({ navigation }) {

  // Sample data for stories
  const stories = [
    {
      id: '1',
      title: 'The Last Summer',
      author: 'Emily Johnson',
      cover: 'https://picsum.photos/id/100/200/300',
      reads: '156K',
      likes: '67.8K',
      comments: '4.5K',
      genre: 'Romance',
      completed: true,
      description: 'A heartwarming romance about two childhood friends who reconnect during their last summer before college.',
    },
    {
      id: '2',
      title: 'Shadows of the Past',
      author: 'Michael Chen',
      cover: 'https://picsum.photos/id/1005/200/300',
      reads: '98.2K',
      likes: '45.1K',
      comments: '3.2K',
      genre: 'Mystery',
      completed: false,
      description: 'Detective Alex Morgan investigates a series of murders connected to an unsolved case from twenty years ago.',
    },
    {
      id: '3',
      title: 'Beyond the Stars',
      author: 'Sarah Williams',
      cover: 'https://picsum.photos/id/1015/200/300',
      reads: '203K',
      likes: '89.4K',
      comments: '6.7K',
      genre: 'Sci-Fi',
      completed: true,
      description: 'In the year 2150, humanity has colonized multiple planets, but a mysterious signal from deep space threatens everything.',
    },
    {
      id: '4',
      title: 'The Enchanted Forest',
      author: 'Daniel Brown',
      cover: 'https://picsum.photos/id/1019/200/300',
      reads: '78.5K',
      likes: '34.2K',
      comments: '2.8K',
      genre: 'Fantasy',
      completed: false,
      description: 'When a young girl discovers a hidden doorway in her backyard, she enters a magical world filled with wonder and danger.',
    },
    {
      id: '5',
      title: 'City of Dreams',
      author: 'Jessica Lee',
      cover: 'https://picsum.photos/id/1025/200/300',
      reads: '112K',
      likes: '56.7K',
      comments: '4.1K',
      genre: 'Drama',
      completed: true,
      description: 'Five strangers\' lives intersect in New York City, each pursuing their dreams while confronting their past.',
    },
    {
      id: '6',
      title: 'The Mountain\'s Secret',
      author: 'Robert Wilson',
      cover: 'https://picsum.photos/id/1035/200/300',
      reads: '65.3K',
      likes: '28.9K',
      comments: '1.8K',
      genre: 'Adventure',
      completed: false,
      description: 'A group of hikers discover an ancient artifact on a remote mountain, unleashing a chain of mysterious events.',
    },
  ];

  // No filters or filtering needed anymore

  const renderStoryItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.storyCard}
      onPress={() => navigation.navigate('BookDetail', { book: item })}
    >
      <Image source={{ uri: item.cover }} style={styles.storyCover} />
      <View style={styles.storyInfo}>
        <Text style={styles.storyTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.storyAuthor} numberOfLines={1}>by {item.author}</Text>
        
        <View style={styles.storyStats}>
          <View style={styles.statItem}>
            <Ionicons name="eye-outline" size={14} color="#666" />
            <Text style={styles.statText}>{item.reads}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="heart-outline" size={14} color="#666" />
            <Text style={styles.statText}>{item.likes}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="chatbubble-outline" size={14} color="#666" />
            <Text style={styles.statText}>{item.comments}</Text>
          </View>
        </View>
        
        <View style={styles.tagsRow}>
          <View style={styles.genreTag}>
            <Text style={styles.tagText}>{item.genre}</Text>
          </View>
          {item.completed && (
            <View style={[styles.genreTag, styles.completedTag]}>
              <Text style={styles.tagText}>Completed</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Stories</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Ionicons name="search" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Stories List */}
      <FlatList
        data={stories}
        renderItem={renderStoryItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.storiesContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="book-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No stories found</Text>
            <Text style={styles.emptySubtext}>Try a different search or filter</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  storiesContainer: {
    padding: 16,
    paddingTop: 8,
  },
  storyCard: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
    padding: 12,
  },
  storyCover: {
    width: 90,
    height: 130,
    borderRadius: 8,
  },
  storyInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  storyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  storyAuthor: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  storyStats: {
    flexDirection: 'row',
    marginTop: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  tagsRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  genreTag: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  completedTag: {
    backgroundColor: '#4caf50',
  },
  tagText: {
    fontSize: 12,
    color: '#fff',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
});
