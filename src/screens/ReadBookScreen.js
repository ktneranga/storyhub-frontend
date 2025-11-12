import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Text,
  Dimensions,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ReadBookScreen({ route, navigation }) {
  const { book, initialChapter } = route.params;
  const [currentChapter, setCurrentChapter] = useState(initialChapter);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const chaptersCount = parseInt(book.chapters) || 0;

  // Function to toggle bookmark
  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // Here you would typically save this to your app's storage
  };

  // Sample chapter content - In a real app, this would come from an API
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
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{book.title}</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="settings-outline" size={24} color="#000" />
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
              color={isBookmarked ? "#ff5722" : "#666"} 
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
          <Ionicons name="chevron-back" size={24} color={currentChapter === 1 ? '#ccc' : '#000'} />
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
          <Ionicons name="chevron-forward" size={24} color={currentChapter === chaptersCount ? '#ccc' : '#000'} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56, // Fixed height to match other screens
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  chapterBookmark: {
    padding: 8,
  },
  chapterText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navText: {
    fontSize: 16,
    color: '#000',
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: '#ccc',
  },
  chapterIndicator: {
    fontSize: 14,
    color: '#666',
  },
});
