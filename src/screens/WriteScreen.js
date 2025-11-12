import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WriteScreen = ({ navigation }) => {
  const drafts = [
    {
      id: 1,
      title: 'Untitled Book',
      cover: 'https://picsum.photos/200/300',
      chaptersCount: 1,
      lastUpdated: '8/4/2025',
      status: 'Draft'
    }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Write</Text>
      </View>

      {/* My Stories Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Stories</Text>
          <TouchableOpacity 
            style={styles.newBookButton}
            onPress={() => navigation.navigate('EditBook')}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.newBookText}>New Book</Text>
          </TouchableOpacity>
        </View>

        {/* Drafts Section */}
        <Text style={styles.subsectionTitle}>Drafts</Text>
        <ScrollView>
          {drafts.map(draft => (
            <TouchableOpacity 
              key={draft.id} 
              style={styles.draftItem}
              onPress={() => navigation.navigate('EditBook', { draft })}
            >
              <Image source={{ uri: draft.cover }} style={styles.draftCover} />
              <View style={styles.draftInfo}>
                <Text style={styles.draftTitle}>{draft.title}</Text>
                <View style={styles.draftDetails}>
                  <Text style={styles.draftText}>
                    {draft.chaptersCount} chapter • Last updated: {draft.lastUpdated}
                  </Text>
                </View>
                <View style={styles.draftStatusTag}>
                  <Ionicons name="document-outline" size={14} color="#666" />
                  <Text style={styles.draftStatusText}>{draft.status}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  section: {
    padding: 16,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  newBookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5722',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  newBookText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '600',
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#666',
  },
  draftItem: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 12,
  },
  draftCover: {
    width: 60,
    height: 90,
    borderRadius: 4,
  },
  draftInfo: {
    marginLeft: 12,
    flex: 1,
  },
  draftTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  draftDetails: {
    marginBottom: 8,
  },
  draftText: {
    color: '#666',
    fontSize: 14,
  },
  draftStatusTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  draftStatusText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 4,
  },
});

export default WriteScreen;
