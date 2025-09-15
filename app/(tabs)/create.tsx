import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const postTypes = [
  { id: 'post', name: 'Post', icon: 'document-text-outline', color: '#DC2626' },
  { id: 'event', name: 'Event', icon: 'calendar-outline', color: '#059669' },
  { id: 'question', name: 'Question', icon: 'help-circle-outline', color: '#D97706' },
  { id: 'note', name: 'Note', icon: 'book-outline', color: '#7C3AED' },
];

export default function CreateScreen() {
  const [selectedType, setSelectedType] = useState('post');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handlePost = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please fill in both title and content');
      return;
    }

    // TODO: Implement actual posting logic
    Alert.alert('Success', 'Your post has been created!', [
      {
        text: 'OK',
        onPress: () => {
          setTitle('');
          setContent('');
          setSelectedImage(null);
        }
      }
    ]);
  };

  const handleImagePicker = () => {
    // TODO: Implement image picker
    Alert.alert('Image Picker', 'Image picker functionality will be implemented');
  };

  const getPlaceholderText = () => {
    switch (selectedType) {
      case 'event':
        return 'Describe your event details...';
      case 'question':
        return 'Ask your question here...';
      case 'note':
        return 'Share your notes...';
      default:
        return 'What\'s on your mind?';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Create Post</Text>
        <TouchableOpacity 
          style={[styles.postButton, (!title.trim() || !content.trim()) && styles.postButtonDisabled]}
          onPress={handlePost}
          disabled={!title.trim() || !content.trim()}
        >
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Post Type Selector */}
      <View style={styles.categoryWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          {postTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.categoryButton,
                selectedType === type.id && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedType(type.id)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.categoryText,
                selectedType === type.id && styles.categoryTextActive
              ]} numberOfLines={1}>
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Create Form */}
      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        {/* Title Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Title</Text>
          <TextInput
            style={styles.titleInput}
            placeholder={`Enter ${selectedType} title...`}
            placeholderTextColor="#9CA3AF"
            value={title}
            onChangeText={setTitle}
            multiline
          />
        </View>

        {/* Content Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Content</Text>
          <TextInput
            style={styles.contentInput}
            placeholder={getPlaceholderText()}
            placeholderTextColor="#9CA3AF"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
        </View>

        {/* Image Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Add Image (Optional)</Text>
          <TouchableOpacity style={styles.imageButton} onPress={handleImagePicker}>
            <Ionicons name="camera-outline" size={24} color="#6B7280" />
            <Text style={styles.imageButtonText}>Add Photo</Text>
          </TouchableOpacity>
          {selectedImage && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              <TouchableOpacity 
                style={styles.removeImageButton}
                onPress={() => setSelectedImage(null)}
              >
                <Ionicons name="close" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Additional Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionButton}>
            <Ionicons name="location-outline" size={20} color="#6B7280" />
            <Text style={styles.optionText}>Add Location</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.optionButton}>
            <Ionicons name="people-outline" size={20} color="#6B7280" />
            <Text style={styles.optionText}>Tag People</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.optionButton}>
            <Ionicons name="pricetag-outline" size={20} color="#6B7280" />
            <Text style={styles.optionText}>Add Tags</Text>
          </TouchableOpacity>
        </View>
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
  postButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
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
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  titleInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 50,
  },
  contentInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 120,
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  imageButtonText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 8,
  },
  imagePreview: {
    position: 'relative',
    marginTop: 12,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#DC2626',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 12,
  },
});

