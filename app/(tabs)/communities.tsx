import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const communities = [
  {
    id: '1',
    name: 'JECRC Coding Club',
    members: 234,
    description: 'Learn, code, and grow together',
    category: 'Technology',
    isJoined: true,
    avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Photography Society',
    members: 156,
    description: 'Capture moments, create memories',
    category: 'Arts',
    isJoined: false,
    avatar: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    name: 'Dance Crew',
    members: 89,
    description: 'Express yourself through dance',
    category: 'Arts',
    isJoined: true,
    avatar: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=100&h=100&fit=crop',
  },
  {
    id: '4',
    name: 'Debate Society',
    members: 67,
    description: 'Think critically, speak confidently',
    category: 'Academic',
    isJoined: false,
    avatar: 'https://images.unsplash.com/photo-1515187029135-18ee286d815c?w=100&h=100&fit=crop',
  },
  {
    id: '5',
    name: 'Sports Club',
    members: 178,
    description: 'Stay fit, stay active',
    category: 'Sports',
    isJoined: true,
    avatar: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop',
  },
  {
    id: '6',
    name: 'Music Society',
    members: 123,
    description: 'Harmony in diversity',
    category: 'Arts',
    isJoined: false,
    avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
  },
];

const categories = ['All', 'Technology', 'Arts', 'Academic', 'Sports'];

export default function CommunitiesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(
    new Set(communities.filter(c => c.isJoined).map(c => c.id))
  );

  const filteredCommunities = communities.filter(community => {
    const matchesSearch = community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         community.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || community.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleJoinToggle = (communityId: string) => {
    setJoinedCommunities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(communityId)) {
        newSet.delete(communityId);
      } else {
        newSet.add(communityId);
      }
      return newSet;
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Communities</Text>
        <TouchableOpacity style={styles.profileButton} activeOpacity={0.7}>
          <Ionicons name="person-circle-outline" size={28} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search communities..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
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

      {/* Communities List */}
      <ScrollView style={styles.communitiesList} showsVerticalScrollIndicator={false}>
        {filteredCommunities.length > 0 ? (
          filteredCommunities.map((community) => (
            <View key={community.id} style={styles.communityCard}>
              <View style={styles.avatarContainer}>
                <Image 
                  source={{ uri: community.avatar }} 
                  style={styles.communityAvatar}
                  onError={() => console.log('Community avatar load error')}
                />
              </View>
              <View style={styles.communityInfo}>
                <Text style={styles.communityName} numberOfLines={1}>
                  {community.name}
                </Text>
                <Text style={styles.communityDescription} numberOfLines={2}>
                  {community.description}
                </Text>
                <View style={styles.communityMeta}>
                  <Text style={styles.communityMembers}>{community.members} members</Text>
                  <View style={styles.communityCategory}>
                    <Text style={styles.categoryTag}>{community.category}</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.joinButton,
                  joinedCommunities.has(community.id) && styles.joinedButton
                ]}
                onPress={() => handleJoinToggle(community.id)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.joinButtonText,
                  joinedCommunities.has(community.id) && styles.joinedButtonText
                ]}>
                  {joinedCommunities.has(community.id) ? 'Joined' : 'Join'}
                </Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No communities found</Text>
          </View>
        )}
      </ScrollView>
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
  title: {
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    marginHorizontal: 20,
    marginVertical: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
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
  communitiesList: {
    flex: 1,
    paddingHorizontal: 20,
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
  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  avatarContainer: {
    marginRight: 16,
  },
  communityAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  communityInfo: {
    flex: 1,
  },
  communityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  communityDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    lineHeight: 18,
  },
  communityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  communityMembers: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  communityCategory: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  categoryTag: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 70,
    alignItems: 'center',
  },
  joinedButton: {
    backgroundColor: '#F3F4F6',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  joinedButtonText: {
    color: '#6B7280',
  },
});

