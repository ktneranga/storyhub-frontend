import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const EditChapterScreen = ({ navigation, route }) => {
  const { chapterNumber = 1, chapterTitle = `Chapter ${chapterNumber}` } = route.params || {};
  const [content, setContent] = useState('');

  const handleSave = () => {
    // Save chapter content
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Chapter</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveButton}>Save</Text>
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
        <TouchableOpacity style={styles.saveButtonContainer}>
          <Ionicons name="save-outline" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>Save</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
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
  saveButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5722',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default EditChapterScreen;
