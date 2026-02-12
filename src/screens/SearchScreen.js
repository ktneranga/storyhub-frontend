import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChipGroup, StoryCardRow, EmptyState } from '../components';
import { colors, spacing, borderRadius } from '../theme';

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
    filterResults();
  }, [searchQuery, filter]);

  const filterResults = () => {
    const results = searchResults.filter(book => {
      const genreMatch = filter === 'All' || book.genre === filter;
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
          <Ionicons name="arrow-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={colors.textGray} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for books, authors, genres..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.textGray} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filters */}
      <View style={styles.filtersContainer}>
        <ChipGroup
          items={filters}
          selectedItems={filter}
          onSelect={setFilter}
          horizontal
        />
      </View>

      {/* Results Count */}
      <Text style={styles.resultsCount}>{filteredResults.length} Results</Text>

      {/* Search Results */}
      <FlatList
        data={filteredResults}
        renderItem={({ item }) => (
          <StoryCardRow
            story={item}
            onPress={() => navigation.navigate('BookDetail', { book: item })}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.storiesContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="book-outline"
            title="No stories found"
            subtitle="Try a different search or filter"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.statusBarPadding,
    backgroundColor: colors.primary,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.pill + 4,
    marginLeft: spacing.md,
    paddingHorizontal: spacing.md,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  filtersContainer: {
    marginVertical: spacing.md,
  },
  resultsCount: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    fontWeight: 'bold',
  },
  storiesContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
});
