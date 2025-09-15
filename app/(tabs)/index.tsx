import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Sample post data
const samplePosts = [
  {
    id: '1',
    title: 'JECRC Tech Fest 2024',
    author: '@Alex_Turner',
    timeAgo: '2h ago',
    content: 'Hey everyone! The annual JECRC Tech Fest is just around the corner. Get ready for a weekend filled with coding competitions, robotics workshops, and guest lectures from industry experts. Don\'t miss out on this amazing opportunity to showcase your skills and learn from the best!',
    likes: 1200,
    comments: 23,
    shares: 12,
    category: 'Events',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: '2',
    title: 'Need Help with DSA Exam',
    author: '@Olivia_Rodrigo',
    timeAgo: '4h ago',
    content: 'Does anyone have notes for the upcoming Data Structures and Algorithms exam? I\'m struggling with the recursion part and could really use some help. Any resources or study groups would be greatly appreciated!',
    likes: 458,
    comments: 15,
    shares: 8,
    category: 'Questions',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: '3',
    title: 'Photography Club Photo Walk',
    author: '@Ethan_Hunt',
    timeAgo: '6h ago',
    content: 'The JECRC Photography Club is organizing a photo walk around the city this Saturday. We\'ll be exploring the old town area and capturing some amazing shots. All skill levels welcome!',
    likes: 234,
    comments: 8,
    shares: 5,
    category: 'Clubs',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: '4',
    title: 'Important Notes: Calculus Midterm',
    author: '@Dr_Singh',
    timeAgo: '8h ago',
    content: 'Students, please note that the Calculus midterm exam has been rescheduled to next Friday. The syllabus remains the same. Good luck with your preparations!',
    likes: 89,
    comments: 12,
    shares: 3,
    category: 'Notes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  },
];

const categories = ['All', 'Events', 'Notes', 'Questions', 'Clubs'];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set());

  const filteredPosts = selectedCategory === 'All' 
    ? samplePosts 
    : samplePosts.filter(post => post.category === selectedCategory);

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleBookmark = (postId: string) => {
    setBookmarkedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const renderPost = ({ item }: { item: typeof samplePosts[0] }) => (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: item.avatar }} 
            style={styles.avatar}
            onError={() => console.log('Avatar load error')}
            defaultSource={require('../../assets/images/icon.png')}
          />
        </View>
        <View style={styles.postInfo}>
          <Text style={styles.postTitle} numberOfLines={2} ellipsizeMode="tail">
            {item.title}
          </Text>
          <Text style={styles.postMeta}>
            Posted by {item.author} • {item.timeAgo}
          </Text>
        </View>
      </View>
      
      <Text style={styles.postContent} numberOfLines={4} ellipsizeMode="tail">
        {item.content}
      </Text>
      
      <View style={styles.engagementBar}>
        <TouchableOpacity 
          style={styles.engagementButton}
          onPress={() => handleLike(item.id)}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={likedPosts.has(item.id) ? "arrow-up" : "arrow-up-outline"} 
            size={20} 
            color={likedPosts.has(item.id) ? "#DC2626" : "#6B7280"} 
          />
          <Text style={[styles.engagementText, likedPosts.has(item.id) && styles.likedText]}>
            {formatNumber(item.likes)}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.engagementButton} activeOpacity={0.7}>
          <Ionicons name="arrow-down-outline" size={20} color="#6B7280" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.engagementButton} activeOpacity={0.7}>
          <Ionicons name="chatbubble-outline" size={20} color="#6B7280" />
          <Text style={styles.engagementText}>{item.comments}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.engagementButton} activeOpacity={0.7}>
          <Ionicons name="share-outline" size={20} color="#6B7280" />
          <Text style={styles.engagementText}>{item.shares}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.engagementButton}
          onPress={() => handleBookmark(item.id)}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={bookmarkedPosts.has(item.id) ? "bookmark" : "bookmark-outline"} 
            size={20} 
            color={bookmarkedPosts.has(item.id) ? "#DC2626" : "#6B7280"} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>JUzzy</Text>
        <TouchableOpacity style={styles.profileButton} activeOpacity={0.8}>
          <Ionicons name="person-circle-outline" size={28} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <View style={styles.categoryWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]} numberOfLines={1}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Posts Feed */}
      <FlatList
        data={filteredPosts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No posts found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 50,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryWrapper: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryContainer: {
    paddingVertical: 16,
  },
  categoryContent: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#DC2626',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  feedContainer: {
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  postContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  postInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
    lineHeight: 20,
  },
  postMeta: {
    fontSize: 12,
    color: '#6B7280',
  },
  postContent: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 16,
  },
  engagementBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  engagementButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  engagementText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
    fontWeight: '500',
  },
  likedText: {
    color: '#DC2626',
    fontWeight: '600',
  },
});
