import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

const EditChapterScreen = ({ navigation, route }) => {
  const { chapterNumber = 1, chapterTitle = `Chapter ${chapterNumber}` } = route.params || {};
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('draft');

  const handleSaveDraft = () => {
    setStatus('draft');
    console.log('Saved as draft');
  };

  const handlePublish = () => {
    setStatus('published');
    console.log('Chapter published');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.black} />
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
          placeholderTextColor={colors.textLight}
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
          <Ionicons name="list" size={24} color={colors.black} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu" size={24} color={colors.black} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu-outline" size={24} color={colors.black} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton}>
          <Ionicons name="menu-outline" size={24} color={colors.black} />
        </TouchableOpacity>
        <View style={styles.toolbarSpacer} />
        <TouchableOpacity
          style={[styles.publishButtonContainer, status === 'published' && styles.publishedButton]}
          onPress={handlePublish}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color={colors.white} />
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
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.statusBarPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.heading,
  },
  statusBadge: {
    ...typography.tiny,
    color: colors.textGray,
    marginTop: 2,
  },
  saveButton: {
    color: colors.primary,
    ...typography.bodyBold,
  },
  chapterTitle: {
    ...typography.screenTitle,
    padding: spacing.lg,
  },
  editorContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  editor: {
    flex: 1,
    padding: spacing.lg,
    ...typography.body,
    lineHeight: 24,
    minHeight: 500,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  toolbarButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boldText: {
    fontWeight: 'bold',
    ...typography.heading,
  },
  italicText: {
    fontStyle: 'italic',
    ...typography.heading,
  },
  toolbarSpacer: {
    flex: 1,
  },
  publishButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.pill,
  },
  publishedButton: {
    backgroundColor: colors.textGray,
  },
  publishButtonText: {
    color: colors.white,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
});

export default EditChapterScreen;
