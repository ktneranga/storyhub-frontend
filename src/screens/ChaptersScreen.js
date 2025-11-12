import React, { useState, useMemo } from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity, Text, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ChaptersScreen({ route, navigation }) {
  const { book } = route.params;
  const [sortType, setSortType] = useState('newest');
  const [showSortOptions, setShowSortOptions] = useState(false);

  // Sample chapters data - In a real app, this would come from an API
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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chapters</Text>
        <TouchableOpacity 
          style={styles.sortButton}
          onPress={() => setShowSortOptions(true)}
        >
          <Ionicons name="filter-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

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
            <TouchableOpacity 
              style={[styles.sortOption, sortType === 'newest' && styles.selectedSort]}
              onPress={() => {
                setSortType('newest');
                setShowSortOptions(false);
              }}
            >
              <Text style={[styles.sortText, sortType === 'newest' && styles.selectedSortText]}>
                Newest First
              </Text>
              {sortType === 'newest' && (
                <Ionicons name="checkmark" size={20} color="#ff5722" />
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sortOption, sortType === 'oldest' && styles.selectedSort]}
              onPress={() => {
                setSortType('oldest');
                setShowSortOptions(false);
              }}
            >
              <Text style={[styles.sortText, sortType === 'oldest' && styles.selectedSortText]}>
                Oldest First
              </Text>
              {sortType === 'oldest' && (
                <Ionicons name="checkmark" size={20} color="#ff5722" />
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sortOption, sortType === 'wordCount' && styles.selectedSort]}
              onPress={() => {
                setSortType('wordCount');
                setShowSortOptions(false);
              }}
            >
              <Text style={[styles.sortText, sortType === 'wordCount' && styles.selectedSortText]}>
                Word Count
              </Text>
              {sortType === 'wordCount' && (
                <Ionicons name="checkmark" size={20} color="#ff5722" />
              )}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Chapters List */}
      {/* Sort Info */}
      <View style={styles.sortInfo}>
        <Text style={styles.sortInfoText}>
          Sorted by: {
            sortType === 'newest' ? 'Newest First' :
            sortType === 'oldest' ? 'Oldest First' :
            'Word Count'
          }
        </Text>
      </View>

      <FlatList
        data={useMemo(() => {
          const sortedData = [...chaptersData];
          switch (sortType) {
            case 'newest':
              return sortedData.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
            case 'oldest':
              return sortedData.sort((a, b) => new Date(a.lastUpdated) - new Date(b.lastUpdated));
            case 'wordCount':
              return sortedData.sort((a, b) => b.wordCount - a.wordCount);
            default:
              return sortedData;
          }
        }, [chaptersData, sortType])}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chapterItem}
            onPress={() => navigation.navigate('ReadBook', { book, initialChapter: item.id })}
          >
            <View style={styles.chapterInfo}>
              <View style={styles.chapterHeader}>
                <Text style={styles.chapterNumber}>Chapter {item.id}</Text>
                <View style={[
                  styles.statusBadge, 
                  { backgroundColor: item.status === 'Published' ? '#4CAF50' : '#FFA000' }
                ]}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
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
            <Ionicons name="chevron-forward" size={20} color="#666" />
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
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  listContent: {
    padding: 16,
  },
  chapterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  chapterInfo: {
    flex: 1,
    marginRight: 16,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chapterNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  chapterDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  chapterMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#888',
  },
  metaDot: {
    fontSize: 12,
    color: '#888',
    marginHorizontal: 6,
  },
  sortButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sortModal: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '80%',
    maxWidth: 300,
  },
  sortTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  selectedSort: {
    backgroundColor: '#fff2ee',
  },
  sortText: {
    fontSize: 16,
    color: '#333',
  },
  selectedSortText: {
    color: '#ff5722',
    fontWeight: '500',
  },
  sortInfo: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sortInfoText: {
    fontSize: 14,
    color: '#666',
  },
});
