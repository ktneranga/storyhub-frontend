import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TextInput, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [filteredResults, setFilteredResults] = useState([]);
  
  const filters = ['All', 'Fantasy', 'Romance', 'Sci-Fi', 'Mystery', 'Adventure', 'Drama'];
  
  const searchResults = [
    {
      id: '1',
      title: 'The Crystal Kingdom',
      author: 'Emily Johnson',
      cover: 'https://picsum.photos/id/100/200/300',
      reads: '125K',
      likes: '45.6K',
      comments: '3.2K',
      genre: 'Fantasy',
      completed: false,
      description: 'A magical journey through a realm where crystals hold the power of creation.'
    },
    {
      id: '2',
      title: 'Midnight Sonata',
      author: 'Richard Taylor',
      cover: 'https://picsum.photos/id/1005/200/300',
      reads: '98K',
      likes: '42.3K',
      comments: '2.8K',
      genre: 'Romance',
      completed: true,
      description: 'A pianist and a dancer find love amid the vibrant nightlife of Paris.'
    },
    {
      id: '3',
      title: 'Quantum Paradox',
      author: 'Alex Chen',
      cover: 'https://picsum.photos/id/1015/200/300',
      reads: '156K',
      likes: '67.8K',
      comments: '5.4K',
      genre: 'Sci-Fi',
      completed: false,
      description: 'A physicist discovers a way to travel between parallel universes but at a terrible cost.'
    },
    {
      id: '4',
      title: 'The Silent Witness',
      author: 'Laura Martinez',
      cover: 'https://picsum.photos/id/1019/200/300',
      reads: '112K',
      likes: '52.4K',
      comments: '3.7K',
      genre: 'Mystery',
      completed: true,
      description: 'A detective must solve a murder where the only witness is unable to speak.'
    },
    {
      id: '5',
      title: 'Beyond the Horizon',
      author: 'Michael Johnson',
      cover: 'https://picsum.photos/id/1025/200/300',
      reads: '87K',
      likes: '39.2K',
      comments: '2.1K',
      genre: 'Adventure',
      completed: false,
      description: 'An expedition to uncharted territories leads to discoveries beyond imagination.'
    },
    {
      id: '6',
      title: 'City Lights',
      author: 'Sarah Williams',
      cover: 'https://picsum.photos/id/1035/200/300',
      reads: '79K',
      likes: '36.1K',
      comments: '1.9K',
      genre: 'Drama',
      completed: true,
      description: 'A struggling artist navigates life, love, and ambition in New York City.'
    }
  ];
  
  useEffect(() => {
    // Filter results whenever search query or filter changes
    filterResults();
  }, [searchQuery, filter]);

  const filterResults = () => {
    const results = searchResults.filter(book => {
      // Apply genre filter if not "All"
      const genreMatch = filter === 'All' || book.genre === filter;
      
      // Apply search filter if there's a search query
      const searchMatch = searchQuery === '' || 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return genreMatch && searchMatch;
    });
    
    setFilteredResults(results);
  };

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for books, authors, genres..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filters */}
      <View style={styles.filtersContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filters}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.filterChip, filter === item && styles.activeFilter]}
              onPress={() => setFilter(item)}
            >
              <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.filtersContent}
        />
      </View>

      {/* Results Count */}
      <Text style={styles.resultsCount}>{filteredResults.length} Results</Text>

      {/* Search Results */}
      <FlatList
        data={filteredResults}
        renderItem={({ item }) => (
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
        )}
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
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#ff5722',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderRadius: 24,
    marginLeft: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  filtersContainer: {
    marginVertical: 12,
  },
  filtersContent: {
    paddingHorizontal: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: '#ff5722',
  },
  filterText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  resultsCount: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    fontWeight: 'bold',
  },
  storiesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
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
    marginBottom: 4,
  },
  storyAuthor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  storyStats: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
    padding: 40,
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
    textAlign: 'center',
  },
});
