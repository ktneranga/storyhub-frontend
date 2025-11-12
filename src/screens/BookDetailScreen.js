import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  TextInput,
  Modal,
  FlatList,
  Animated,
  SafeAreaView,
  Keyboard
} from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function BookDetailScreen({ route, navigation }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(12500);
  const [isCommentsVisible, setIsCommentsVisible] = useState(false);
  const [comments] = useState([
    {
      id: '1',
      author: 'John Doe',
      avatar: 'https://picsum.photos/50',
      text: 'This book is amazing! The character development is fantastic.',
      time: '1 hour ago',
      likes: 24,
      replies: [
        {
          id: '1.1',
          author: 'Jane Smith',
          avatar: 'https://picsum.photos/51',
          text: 'I agree! Can\'t wait for the next chapter!',
          time: '30 mins ago',
          likes: 5,
        }
      ]
    },
    {
      id: '2',
      author: 'Sarah Wilson',
      avatar: 'https://picsum.photos/52',
      text: 'The plot twists in this book kept me on the edge of my seat!',
      time: '2 hours ago',
      likes: 15,
      replies: []
    },
    {
      id: '3',
      author: 'Sarah Wilson',
      avatar: 'https://picsum.photos/52',
      text: 'The plot twists in this book kept me on the edge of my seat!',
      time: '2 hours ago',
      likes: 15,
      replies: []
    }
  ]);

  const { book } = route.params || {
    title: 'The Last Summer',
    author: 'Emily Johnson',
    reads: '156,700',
    likes: '67,800',
    chapters: '2',
    genre: 'Romance',
    cover: 'https://picsum.photos/400/600',
    description: 'A heartwarming romance about two childhood friends who reconnect during their last summer before college.',
    authorBio: 'Bestselling author of fantasy and romance novels. Lover of coffee and...',
    completed: true
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Book Cover and Info */}
        <View style={styles.coverSection}>
          <Image source={{ uri: book.cover }} style={styles.coverImage} />
          <View style={styles.bookInfo}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>by {book.author}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Ionicons name="eye-outline" size={16} color="#666" />
                <Text style={styles.statText}>{book.reads} reads</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="heart-outline" size={16} color="#666" />
                <Text style={styles.statText}>{book.likes} likes</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="document-text-outline" size={16} color="#666" />
                <Text style={styles.statText}>{book.chapters} chapters</Text>
              </View>
            </View>

            <View style={styles.tagRow}>
              <View style={styles.genreTag}>
                <Text style={styles.genreText}>{book.genre}</Text>
              </View>
              {book.completed && (
                <View style={styles.completedTag}>
                  <Text style={styles.completedText}>Completed</Text>
                </View>
              )}
            </View>

            <TouchableOpacity 
              style={styles.startButton}
              onPress={() => navigation.navigate('ReadBook', { book, initialChapter: 1 })}
            >
              <Text style={styles.startButtonText}>Start Reading</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{book.description}</Text>
          <TouchableOpacity>
            <Text style={styles.showMore}>Show More</Text>
          </TouchableOpacity>
        </View>

        {/* Author Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About the Author</Text>
          <View style={styles.authorSection}>
            <Image 
              source={{ uri: 'https://picsum.photos/100' }} 
              style={styles.authorImage} 
            />
            <View style={styles.authorInfo}>
              <View style={styles.authorHeader}>
                <View>
                  <Text style={styles.authorName}>{book.author}</Text>
                  <Text style={styles.followersText}>{followersCount.toLocaleString()} followers</Text>
                </View>
                <TouchableOpacity 
                  style={[
                    styles.followButton,
                    isFollowing && styles.followingButton
                  ]}
                  onPress={() => {
                    setIsFollowing(!isFollowing);
                    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);
                  }}
                >
                  <Ionicons 
                    name={isFollowing ? "checkmark" : "add"} 
                    size={16} 
                    color={isFollowing ? "#666" : "#fff"} 
                  />
                  <Text style={[
                    styles.followButtonText,
                    isFollowing && styles.followingButtonText
                  ]}>
                    {isFollowing ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.authorBio}>{book.authorBio}</Text>
            </View>
          </View>
        </View>

        {/* Chapters Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Chapters</Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => navigation.navigate('Chapters', { book })}
            >
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {[...Array(Math.min(3, parseInt(book.chapters) || 0))].map((_, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.chapterItem}
              onPress={() => navigation.navigate('ReadBook', { book, initialChapter: index + 1 })}
            >
              <View style={styles.chapterInfo}>
                <Text style={styles.chapterNumber}>Chapter {index + 1}</Text>
                <Text style={styles.chapterDate}>2 days ago</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          ))}
          {(parseInt(book.chapters) || 0) > 3 && (
            <TouchableOpacity 
              style={styles.showMoreChapters}
              onPress={() => navigation.navigate('Chapters', { book })}
            >
              <Text style={styles.showMoreText}>+{(parseInt(book.chapters) || 0) - 3} more chapters</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Comments Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Comments</Text>
            <TouchableOpacity 
              style={styles.viewAllButton}
              onPress={() => setIsCommentsVisible(true)}
            >
              <Text style={styles.viewAllText}>View All ({comments.length})</Text>
            </TouchableOpacity>
          </View>
          
          {/* Comments Preview */}
          <TouchableOpacity 
            style={styles.commentsPreview}
            onPress={() => setIsCommentsVisible(true)}
          >
            {comments.slice(0, 2).map((comment, index) => (
              <View key={comment.id} style={[
                styles.previewComment,
                index === 0 && styles.firstPreviewComment
              ]}>
                <Image source={{ uri: comment.avatar }} style={styles.previewAvatar} />
                <View style={styles.previewContent}>
                  <View style={styles.previewBubble}>
                    <Text style={styles.previewAuthor}>{comment.author}</Text>
                    <Text style={styles.previewText} numberOfLines={2}>
                      {comment.text}
                    </Text>
                  </View>
                  <View style={styles.previewFooter}>
                    <Text style={styles.commentTime}>{comment.time}</Text>
                    <TouchableOpacity>
                      <Text style={styles.actionText}>Like • {comment.likes}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Comments Modal */}
      <Modal
        visible={isCommentsVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsCommentsVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setIsCommentsVisible(false)}
              >
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Comments</Text>
              <View style={styles.headerSpacer} />
            </View>

            <FlatList
              data={comments}
              keyExtractor={item => item.id}
              renderItem={({ item: comment }) => (
                <View style={styles.modalCommentItem}>
                  <Image source={{ uri: comment.avatar }} style={styles.commentAvatar} />
                  <View style={styles.commentContent}>
                    <View style={styles.commentBubble}>
                      <Text style={styles.commentAuthor}>{comment.author}</Text>
                      <Text style={styles.commentText}>{comment.text}</Text>
                    </View>
                    <View style={styles.commentFooter}>
                      <Text style={styles.commentTime}>{comment.time}</Text>
                      <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionText}>Like • {comment.likes}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionText}>Reply</Text>
                      </TouchableOpacity>
                    </View>
                    
                    {comment.replies?.length > 0 && (
                      <View style={styles.repliesContainer}>
                        {comment.replies.map(reply => (
                          <View key={reply.id} style={styles.replyContainer}>
                            <Image source={{ uri: reply.avatar }} style={styles.replyAvatar} />
                            <View style={styles.replyContent}>
                              <View style={styles.commentBubble}>
                                <Text style={styles.commentAuthor}>{reply.author}</Text>
                                <Text style={styles.commentText}>{reply.text}</Text>
                              </View>
                              <View style={styles.commentFooter}>
                                <Text style={styles.commentTime}>{reply.time}</Text>
                                <TouchableOpacity style={styles.actionButton}>
                                  <Text style={styles.actionText}>Like • {reply.likes}</Text>
                                </TouchableOpacity>
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                </View>
              )}
              ListFooterComponent={<View style={{ height: 100 }} />}
            />

            <View style={styles.modalInputContainer}>
              <View style={styles.commentInputContainer}>
                <TextInput
                  style={styles.commentInput}
                  placeholder="Write a comment..."
                  multiline
                  maxLength={1000}
                  onSubmitEditing={Keyboard.dismiss}
                />
                <TouchableOpacity style={styles.commentButton}>
                  <Text style={styles.commentButtonText}>Post</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  coverSection: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 24,
  },
  coverImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  bookInfo: {
    width: '100%',
    paddingHorizontal: 16,
    marginTop: -40,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  statText: {
    marginLeft: 6,
    color: '#666',
  },
  tagRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  genreTag: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  genreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  completedTag: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  completedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  startButton: {
    backgroundColor: '#ff5722',
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  showMore: {
    color: '#ff5722',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  authorSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  authorInfo: {
    flex: 1,
  },
  authorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  followersText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  authorBio: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ff5722',
  },
  followingButton: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
  },
  followButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  followingButtonText: {
    color: '#666',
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
  },
  chapterNumber: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  chapterDate: {
    fontSize: 14,
    color: '#666',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAllButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  viewAllText: {
    color: '#ff5722',
    fontSize: 14,
    fontWeight: '600',
  },
  showMoreChapters: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  showMoreText: {
    color: '#ff5722',
    fontSize: 14,
    fontWeight: '600',
  },
  // Comments Section Styles
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    padding: 8,
  },
  commentInput: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 12,
  },
  commentButton: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginLeft: 8,
  },
  commentButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  commentsList: {
    marginTop: 16,
  },
  commentItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  commentAuthor: {
    fontWeight: '600',
    fontSize: 14,
  },
  commentTime: {
    fontSize: 12,
    color: '#666',
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  commentActions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  actionText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  replies: {
    marginTop: 12,
    marginLeft: 20,
    borderLeftWidth: 1,
    borderLeftColor: '#ddd',
    paddingLeft: 12,
  },
  replyItem: {
    flexDirection: 'row',
    marginTop: 12,
  },
  replyAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
  },
  replyContent: {
    flex: 1,
  },
  // Facebook-style comment section styles
  commentsPreview: {
    marginTop: 8,
  },
  previewComment: {
    flexDirection: 'row',
    marginTop: 12,
  },
  firstPreviewComment: {
    marginTop: 0,
  },
  previewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  previewContent: {
    flex: 1,
  },
  previewBubble: {
    backgroundColor: '#f0f2f5',
    borderRadius: 18,
    padding: 12,
  },
  previewAuthor: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 2,
  },
  previewText: {
    fontSize: 13,
    color: '#1c1e21',
  },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginLeft: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    minHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  closeButton: {
    padding: 4,
  },
  headerSpacer: {
    width: 28, // Same width as close button for centering
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  modalCommentItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: '#f0f2f5',
    borderRadius: 18,
    padding: 12,
  },
  commentAuthor: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1c1e21',
  },
  commentFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: 12,
  },
  commentTime: {
    fontSize: 12,
    color: '#65676b',
    marginRight: 16,
  },
  actionButton: {
    marginRight: 16,
  },
  actionText: {
    fontSize: 12,
    color: '#65676b',
    fontWeight: '500',
  },
  repliesContainer: {
    marginTop: 8,
  },
  replyContainer: {
    flexDirection: 'row',
    marginTop: 8,
    marginLeft: 24,
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 12,
  },
  replyContent: {
    flex: 1,
  },
  modalInputContainer: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  }
});
