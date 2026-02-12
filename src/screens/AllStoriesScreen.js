import React from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader, StoryCardRow, EmptyState } from '../components';
import { colors, spacing } from '../theme';

export default function AllStoriesScreen({ navigation }) {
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

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="All Stories"
        onBackPress={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity onPress={() => navigation.navigate('Search')} style={styles.iconButton}>
            <Ionicons name="search" size={24} color={colors.textDark} />
          </TouchableOpacity>
        }
      />

      <FlatList
        data={stories}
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
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storiesContainer: {
    padding: spacing.lg,
    paddingTop: spacing.sm,
  },
});
