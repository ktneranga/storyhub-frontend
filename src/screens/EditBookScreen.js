import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { ScreenHeader, PrimaryButton, ChipGroup } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';

const EditBookScreen = ({ navigation, route }) => {
  const [book, setBook] = useState(route.params?.draft || {
    title: 'Untitled Book',
    description: '',
    cover: 'https://picsum.photos/200/300',
    status: 'Ongoing',
    visibility: 'private',
    chapters: [{ id: 1, title: 'Chapter 1', content: '' }, { id: 2, title: 'Chapter 2', content: '' }]
  });

  const categories = [
    'Fantasy', '\u1780\u17C1\u178F\u17B7\u1780\u1790\u17B6', 'Romance', 'Sci-Fi', 'Mystery',
    'Horror', 'Adventure', 'Young Adult',
    'Historical Fiction', 'Non-Fiction', 'Poetry'
  ];

  const [selectedCategories, setSelectedCategories] = useState(['Fantasy']);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to change the cover!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [2, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const manipResult = await manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 800 } }],
        { compress: 0.8, format: SaveFormat.JPEG }
      );

      setBook({ ...book, cover: manipResult.uri });
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Edit Book"
        onBackPress={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.saveButton}>Save</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.content}>
        {/* Cover Image */}
        <View style={styles.coverContainer}>
          <Image source={{ uri: book.cover }} style={styles.coverImage} />
          <PrimaryButton
            title="Change Cover"
            onPress={pickImage}
            size="small"
            style={styles.changeCoverButton}
          />
        </View>

        {/* Title */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.titleInput}
            value={book.title}
            onChangeText={(text) => setBook({ ...book, title: text })}
            placeholder="Untitled Book"
          />
        </View>

        {/* Description */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.descriptionInput}
            value={book.description}
            onChangeText={(text) => setBook({ ...book, description: text })}
            placeholder="Start writing your description here..."
            multiline
          />
        </View>

        {/* Categories */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Categories</Text>
          <ChipGroup
            items={categories}
            selectedItems={selectedCategories}
            onSelect={setSelectedCategories}
            multiSelect
            style={styles.categoriesContainer}
          />
        </View>

        {/* Status */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Status</Text>
          <TouchableOpacity style={styles.statusButton}>
            <Text style={styles.statusText}>{book.status}</Text>
          </TouchableOpacity>
        </View>

        {/* Visibility */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Visibility</Text>
          <View style={styles.visibilityContainer}>
            <TouchableOpacity
              style={[styles.visibilityOption, book.visibility === 'private' && styles.visibilitySelected]}
              onPress={() => setBook({ ...book, visibility: 'private' })}
            >
              <Ionicons
                name="lock-closed"
                size={20}
                color={book.visibility === 'private' ? colors.primary : colors.textGray}
              />
              <Text style={[styles.visibilityText, book.visibility === 'private' && styles.visibilityTextSelected]}>
                Private
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.visibilityOption, book.visibility === 'public' && styles.visibilitySelected]}
              onPress={() => setBook({ ...book, visibility: 'public' })}
            >
              <Ionicons
                name="globe"
                size={20}
                color={book.visibility === 'public' ? colors.primary : colors.textGray}
              />
              <Text style={[styles.visibilityText, book.visibility === 'public' && styles.visibilityTextSelected]}>
                Public
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.visibilityHelp}>
            {book.visibility === 'private'
              ? 'Only you can see this book'
              : 'Everyone can read this book'}
          </Text>
        </View>

        {/* Chapters */}
        <View style={styles.inputContainer}>
          <View style={styles.chapterHeader}>
            <Text style={styles.label}>Chapters</Text>
            <TouchableOpacity
              style={styles.addChapterButton}
              onPress={() => navigation.navigate('EditChapter', { chapterNumber: book.chapters.length + 1 })}
            >
              <Ionicons name="add" size={20} color={colors.white} />
              <Text style={styles.addChapterText}>Add Chapter</Text>
            </TouchableOpacity>
          </View>
          {book.chapters.map((chapter, index) => (
            <TouchableOpacity key={chapter.id} style={styles.chapterItem}>
              <View style={styles.chapterNumber}>
                <Text style={styles.chapterNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.chapterInfo}>
                <Text style={styles.chapterTitle}>{chapter.title}</Text>
                <Text style={styles.chapterStatus}>No content yet</Text>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('EditChapter', {
                  chapterNumber: index + 1,
                  chapterTitle: chapter.title,
                  content: chapter.content
                })}
              >
                <Ionicons name="create-outline" size={24} color={colors.textGray} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Buttons */}
        <View style={styles.bottomButtons}>
          <PrimaryButton
            title="Delete Book"
            icon="trash-outline"
            variant="outline"
            color={colors.error}
            fullWidth
            size="small"
            style={styles.deleteButton}
          />
          <PrimaryButton
            title="Publish Book"
            icon="share-outline"
            color={colors.secondary}
            fullWidth
            size="small"
            style={styles.publishButton}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  saveButton: {
    color: colors.primary,
    ...typography.bodyBold,
  },
  content: {
    flex: 1,
  },
  coverContainer: {
    alignItems: 'center',
    padding: spacing.lg,
  },
  coverImage: {
    width: 200,
    height: 300,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
  },
  changeCoverButton: {
    borderRadius: borderRadius.pill,
  },
  inputContainer: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  label: {
    ...typography.bodyBold,
    marginBottom: spacing.sm,
    color: colors.textDark,
  },
  titleInput: {
    ...typography.body,
    padding: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  descriptionInput: {
    ...typography.body,
    padding: spacing.sm,
    height: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: borderRadius.md,
  },
  categoriesContainer: {
    marginTop: spacing.sm,
  },
  statusButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: 10,
    borderRadius: borderRadius.pill,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: colors.white,
    fontWeight: '600',
  },
  visibilityContainer: {
    flexDirection: 'row',
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  visibilityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.sm,
  },
  visibilitySelected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  visibilityText: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
  visibilityTextSelected: {
    color: colors.primary,
    fontWeight: '500',
  },
  visibilityHelp: {
    ...typography.caption,
    color: colors.textGray,
    marginTop: spacing.sm,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  addChapterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.pill,
  },
  addChapterText: {
    color: colors.white,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  chapterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  chapterNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  chapterNumberText: {
    color: colors.white,
    fontWeight: '600',
  },
  chapterInfo: {
    flex: 1,
  },
  chapterTitle: {
    ...typography.bodyBold,
  },
  chapterStatus: {
    color: colors.textGray,
    ...typography.bodySmall,
  },
  bottomButtons: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  deleteButton: {
    borderRadius: borderRadius.md,
  },
  publishButton: {
    borderRadius: borderRadius.md,
  },
});

export default EditBookScreen;
