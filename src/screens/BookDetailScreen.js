import React, { useState } from 'react';
import {
  StyleSheet, View, ScrollView, TouchableOpacity, Image,
  Dimensions, TextInput, Modal, FlatList, SafeAreaView, Keyboard
} from 'react-native';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton, Badge, StatRow, SectionHeader } from '../components';
import { colors, spacing, typography, borderRadius, shadows } from '../theme';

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
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Book Cover and Info */}
        <View style={styles.coverSection}>
          <Image source={{ uri: book.cover }} style={styles.coverImage} />
          <View style={styles.bookInfo}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>by {book.author}</Text>

            <StatRow
              stats={[
                { icon: 'eye-outline', value: book.reads, label: 'reads' },
                { icon: 'heart-outline', value: book.likes, label: 'likes' },
                { icon: 'document-text-outline', value: book.chapters, label: 'chapters' },
              ]}
              iconSize={16}
              style={styles.statsRow}
            />

            <View style={styles.tagRow}>
              <Badge label={book.genre} />
              {book.completed && (
                <Badge label="Completed" variant="success" style={styles.tagSpacing} />
              )}
            </View>

            <PrimaryButton
              title="Start Reading"
              onPress={() => navigation.navigate('ReadBook', { book, initialChapter: 1 })}
              fullWidth
              style={styles.startButton}
            />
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
                  style={[styles.followButton, isFollowing && styles.followingButton]}
                  onPress={() => {
                    setIsFollowing(!isFollowing);
                    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);
                  }}
                >
                  <Ionicons
                    name={isFollowing ? "checkmark" : "add"}
                    size={16}
                    color={isFollowing ? colors.textGray : colors.white}
                  />
                  <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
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
          <View style={styles.sectionHeaderRow}>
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
              <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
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
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Comments</Text>
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => setIsCommentsVisible(true)}
            >
              <Text style={styles.viewAllText}>View All ({comments.length})</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.commentsPreview}
            onPress={() => setIsCommentsVisible(true)}
          >
            {comments.slice(0, 2).map((comment, index) => (
              <View key={comment.id} style={[styles.previewComment, index === 0 && styles.firstPreviewComment]}>
                <Image source={{ uri: comment.avatar }} style={styles.previewAvatar} />
                <View style={styles.previewContent}>
                  <View style={styles.previewBubble}>
                    <Text style={styles.previewAuthor}>{comment.author}</Text>
                    <Text style={styles.previewText} numberOfLines={2}>{comment.text}</Text>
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
              <TouchableOpacity style={styles.closeButton} onPress={() => setIsCommentsVisible(false)}>
                <Ionicons name="close" size={24} color={colors.black} />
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
              <View style={styles.commentInputRow}>
                <TextInput
                  style={styles.commentInput}
                  placeholder="Write a comment..."
                  multiline
                  maxLength={1000}
                  onSubmitEditing={Keyboard.dismiss}
                />
                <TouchableOpacity style={styles.commentPostButton}>
                  <Text style={styles.commentPostText}>Post</Text>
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
    backgroundColor: colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    paddingTop: spacing.statusBarPadding,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.pill,
    backgroundColor: colors.overlayLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  coverSection: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: spacing.xxl,
  },
  coverImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  bookInfo: {
    width: '100%',
    paddingHorizontal: spacing.lg,
    marginTop: -40,
    backgroundColor: colors.background,
    borderTopLeftRadius: spacing.xxl,
    borderTopRightRadius: spacing.xxl,
    paddingTop: spacing.xxl,
  },
  title: {
    ...typography.screenTitle,
    marginBottom: spacing.sm,
  },
  author: {
    ...typography.body,
    color: colors.textGray,
    marginBottom: spacing.lg,
  },
  statsRow: {
    marginBottom: spacing.lg,
  },
  tagRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  tagSpacing: {
    marginLeft: spacing.sm,
  },
  startButton: {
    borderRadius: borderRadius.pill + 4,
  },
  section: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    color: colors.textDark,
    lineHeight: 24,
  },
  showMore: {
    color: colors.primary,
    ...typography.bodySmallBold,
    marginTop: spacing.sm,
  },
  authorSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: spacing.lg,
  },
  authorInfo: {
    flex: 1,
  },
  authorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  authorName: {
    ...typography.bodyBold,
    marginBottom: 2,
  },
  followersText: {
    ...typography.caption,
    color: colors.textGray,
    marginBottom: spacing.xs,
  },
  authorBio: {
    ...typography.bodySmall,
    color: colors.textGray,
    lineHeight: 20,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.tag,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  followingButton: {
    backgroundColor: colors.background,
    borderColor: colors.borderLight,
  },
  followButtonText: {
    color: colors.white,
    ...typography.bodySmallMedium,
    marginLeft: spacing.xs,
  },
  followingButtonText: {
    color: colors.textGray,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  viewAllText: {
    color: colors.primary,
    ...typography.bodySmallBold,
  },
  chapterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  chapterInfo: {
    flex: 1,
  },
  chapterNumber: {
    ...typography.bodyMedium,
    marginBottom: spacing.xs,
  },
  chapterDate: {
    ...typography.bodySmall,
    color: colors.textGray,
  },
  showMoreChapters: {
    padding: spacing.lg,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  showMoreText: {
    color: colors.primary,
    ...typography.bodySmallBold,
  },
  // Comments styles
  commentsPreview: {
    marginTop: spacing.sm,
  },
  previewComment: {
    flexDirection: 'row',
    marginTop: spacing.md,
  },
  firstPreviewComment: {
    marginTop: 0,
  },
  previewAvatar: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.tag,
    marginRight: spacing.md,
  },
  previewContent: {
    flex: 1,
  },
  previewBubble: {
    backgroundColor: colors.commentBubble,
    borderRadius: 18,
    padding: spacing.md,
  },
  previewAuthor: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 2,
  },
  previewText: {
    fontSize: 13,
    color: colors.commentText,
  },
  previewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    marginLeft: spacing.md,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.background,
    borderTopLeftRadius: borderRadius.modal,
    borderTopRightRadius: borderRadius.modal,
    maxHeight: '90%',
    minHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  closeButton: {
    padding: spacing.xs,
  },
  headerSpacer: {
    width: 28,
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    ...typography.bodyBold,
  },
  modalCommentItem: {
    flexDirection: 'row',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: spacing.md,
  },
  commentContent: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: colors.commentBubble,
    borderRadius: 18,
    padding: spacing.md,
  },
  commentAuthor: {
    fontWeight: '600',
    ...typography.bodySmall,
    marginBottom: 2,
  },
  commentText: {
    ...typography.bodySmall,
    lineHeight: 20,
    color: colors.commentText,
  },
  commentFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: spacing.md,
  },
  commentTime: {
    ...typography.caption,
    color: colors.commentMeta,
    marginRight: spacing.lg,
  },
  actionButton: {
    marginRight: spacing.lg,
  },
  actionText: {
    ...typography.captionMedium,
    color: colors.commentMeta,
  },
  repliesContainer: {
    marginTop: spacing.sm,
  },
  replyContainer: {
    flexDirection: 'row',
    marginTop: spacing.sm,
    marginLeft: spacing.xxl,
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: spacing.md,
  },
  replyContent: {
    flex: 1,
  },
  modalInputContainer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  commentInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: borderRadius.pill,
    padding: spacing.sm,
  },
  commentInput: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: spacing.md,
  },
  commentPostButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.tag,
    marginLeft: spacing.sm,
  },
  commentPostText: {
    color: colors.white,
    fontWeight: '600',
  },
});
