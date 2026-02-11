import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const EditChapterScreen = ({ navigation, route }) => {
  const { chapterNumber = 1, chapterTitle = `Chapter ${chapterNumber}` } = route.params || {};
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('draft'); // 'draft' or 'published'

  const handleSaveDraft = () => {
    // Save chapter content as draft
    setStatus('draft');
    // TODO: Save to backend/storage with status: 'draft'
    console.log('Saved as draft');
    // Optionally show a toast/alert confirming save
  };

  const handlePublish = () => {
    // Publish the chapter
    setStatus('published');
    // TODO: Save to backend/storage with status: 'published'
    console.log('Chapter published');
    // Show success message and navigate back
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Edit Chapter</Text>
          <Text style={styles.statusBadge}>{status === 'draft' ? 'Draft' : 'Published'}</Text>
        </View>
        <TouchableOpacity onPress={handleSaveDraft}>
          <Text style={styles.saveButton}>Save Draft</Text>
        </TouchableOpacity>
      </View>

      {/* Chapter Title */}
      <Text style={styles.chapterTitle}>{chapterTitle}</Text>

      {/* Editor Area */}
      <ScrollView style={styles.editorContainer}>
        <TextInput
          style={styles.editor}
          multiline
          placeholder="Start writing your story..."
          placeholderTextColor="#999"
          value={content}
          onChangeText={setContent}
          textAlignVertical="top"
        />
      </ScrollView>

      {/* Formatting Toolbar */}
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolbarButton}>
          <Text style={styles.boldText}>B</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Text style={styles.italicText}>I</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="list" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu-outline" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu-outline" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.toolbarSpacer} />
        <TouchableOpacity 
          style={[styles.publishButtonContainer, status === 'published' && styles.publishedButton]}
          onPress={handlePublish}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
          <Text style={styles.publishButtonText}>
            {status === 'published' ? 'Published' : 'Publish'}
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  statusBadge: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  saveButton: {
    color: '#ff5722',
    fontSize: 16,
    fontWeight: '600',
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
  },
  editorContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  editor: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    minHeight: 500,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  toolbarButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  italicText: {
    fontStyle: 'italic',
    fontSize: 18,
  },
  toolbarSpacer: {
    flex: 1,
  },
  publishButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  publishedButton: {
    backgroundColor: '#666',
  },
  publishButtonText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default EditChapterScreen;
