import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const activities = [
    {
      id: 1,
      type: 'chapter',
      title: 'The Crystal Kingdom',
      time: '2 days ago'
    },
    {
      id: 2,
      type: 'like',
      title: 'Quantum Paradox',
      time: '5 days ago'
    },
    {
      id: 3,
      type: 'write',
      title: 'Untitled Book',
      time: '1 week ago'
    }
  ];

  const renderActivityIcon = (type) => {
    switch (type) {
      case 'chapter':
        return <View style={[styles.activityIcon, { backgroundColor: '#6200ee' }]}>
          <Ionicons name="book-outline" size={20} color="#fff" />
        </View>;
      case 'like':
        return <View style={[styles.activityIcon, { backgroundColor: '#ff5722' }]}>
          <Ionicons name="heart-outline" size={20} color="#fff" />
        </View>;
      case 'write':
        return <View style={[styles.activityIcon, { backgroundColor: '#4caf50' }]}>
          <Ionicons name="create-outline" size={20} color="#fff" />
        </View>;
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.profileImage}
        />
        <Text style={styles.username}>You</Text>
        <Text style={styles.bio}>An aspiring author with a passion for storytelling.</Text>
        
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Books</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>124</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>87</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        {/* Edit Profile Button */}
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Activity Section */}
      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Activity</Text>
        {activities.map(activity => (
          <View key={activity.id} style={styles.activityItem}>
            {renderActivityIcon(activity.type)}
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>
                {activity.type === 'chapter' && 'You published a new chapter in '}
                {activity.type === 'like' && 'You liked '}
                {activity.type === 'write' && 'You started writing '}
                <Text style={styles.activityHighlight}>{activity.title}</Text>
              </Text>
              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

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
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  editButton: {
    backgroundColor: '#ff5722',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
    width: '100%',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  activitySection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  activityHighlight: {
    fontWeight: '600',
  },
  activityTime: {
    fontSize: 14,
    color: '#666',
  },
});
