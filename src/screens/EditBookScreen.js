import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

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
    'Fantasy', 'කෙටි කථා', 'Romance', 'Sci-Fi', 'Mystery',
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
      // Resize to optimal size while maintaining quality
      const manipResult = await manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 800 } }], // Maintains aspect ratio
        { compress: 0.8, format: SaveFormat.JPEG }
      );
      
      setBook({ ...book, cover: manipResult.uri });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Book</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Cover Image */}
        <View style={styles.coverContainer}>
          <Image source={{ uri: book.cover }} style={styles.coverImage} />
          <TouchableOpacity style={styles.changeCoverButton} onPress={pickImage}>
            <Text style={styles.changeCoverText}>Change Cover</Text>
          </TouchableOpacity>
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
          <View style={styles.categoriesContainer}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategories.includes(category) && styles.selectedCategory
                ]}
                onPress={() => {
                  if (selectedCategories.includes(category)) {
                    setSelectedCategories(selectedCategories.filter(c => c !== category));
                  } else {
                    setSelectedCategories([...selectedCategories, category]);
                  }
                }}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategories.includes(category) && styles.selectedCategoryText
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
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
              style={[
                styles.visibilityOption,
                book.visibility === 'private' && styles.visibilitySelected
              ]}
              onPress={() => setBook({ ...book, visibility: 'private' })}
            >
              <Ionicons 
                name="lock-closed" 
                size={20} 
                color={book.visibility === 'private' ? '#ff5722' : '#666'} 
              />
              <Text style={[
                styles.visibilityText,
                book.visibility === 'private' && styles.visibilityTextSelected
              ]}>Private</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.visibilityOption,
                book.visibility === 'public' && styles.visibilitySelected
              ]}
              onPress={() => setBook({ ...book, visibility: 'public' })}
            >
              <Ionicons 
                name="globe" 
                size={20} 
                color={book.visibility === 'public' ? '#ff5722' : '#666'} 
              />
              <Text style={[
                styles.visibilityText,
                book.visibility === 'public' && styles.visibilityTextSelected
              ]}>Public</Text>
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
              onPress={() => navigation.navigate('EditChapter', { 
                chapterNumber: book.chapters.length + 1 
              })}
            >
              <Ionicons name="add" size={20} color="#fff" />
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
                <Ionicons name="create-outline" size={24} color="#666" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Buttons */}
        <View style={styles.bottomButtons}>
          <TouchableOpacity style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={20} color="#ff3b30" />
            <Text style={styles.deleteButtonText}>Delete Book</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.publishButton}>
            <Ionicons name="share-outline" size={20} color="#fff" />
            <Text style={styles.publishButtonText}>Publish Book</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  visibilityContainer: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 12,
  },
  visibilityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    gap: 8,
  },
  visibilitySelected: {
    backgroundColor: '#fff2ee',
    borderColor: '#ff5722',
  },
  visibilityText: {
    fontSize: 14,
    color: '#666',
  },
  visibilityTextSelected: {
    color: '#ff5722',
    fontWeight: '500',
  },
  visibilityHelp: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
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
  content: {
    flex: 1,
  },
  coverContainer: {
    alignItems: 'center',
    padding: 16,
  },
  coverImage: {
    width: 200,
    height: 300,
    borderRadius: 8,
    marginBottom: 16,
  },
  changeCoverButton: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  changeCoverText: {
    color: '#fff',
    fontWeight: '600',
  },
  inputContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  titleInput: {
    fontSize: 16,
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  descriptionInput: {
    fontSize: 16,
    padding: 8,
    height: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    marginBottom: 8,
  },
  selectedCategory: {
    backgroundColor: '#ff5722',
  },
  categoryText: {
    color: '#666',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  statusButton: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontWeight: '600',
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addChapterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5722',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addChapterText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '600',
  },
  chapterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    marginBottom: 8,
  },
  chapterNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ff5722',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  chapterNumberText: {
    color: '#fff',
    fontWeight: '600',
  },
  chapterInfo: {
    flex: 1,
  },
  chapterTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  chapterStatus: {
    color: '#666',
    fontSize: 14,
  },
  bottomButtons: {
    padding: 16,
    gap: 16,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ff3b30',
    borderRadius: 8,
  },
  deleteButtonText: {
    color: '#ff3b30',
    marginLeft: 8,
    fontWeight: '600',
  },
  publishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#1a237e',
    borderRadius: 8,
  },
  publishButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
});

export default EditBookScreen;
