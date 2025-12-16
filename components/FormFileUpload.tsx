/**
 * File upload component for documents
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

interface FormFileUploadProps {
  label: string;
  value: any;
  onChange: (file: any) => void;
  error?: string;
  required?: boolean;
  acceptedTypes?: string[];
  containerStyle?: any;
}

export function FormFileUpload({
  label,
  value,
  onChange,
  error,
  required = false,
  acceptedTypes = ['application/pdf', 'image/*'],
  containerStyle,
}: FormFileUploadProps) {
  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: acceptedTypes,
        copyToCacheDirectory: true,
      });

      if (result.canceled === false && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        onChange(file);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <TouchableOpacity
        style={[styles.uploadButton, error && styles.uploadButtonError]}
        onPress={handlePickDocument}
      >
        <Text style={styles.uploadButtonText}>
          {value ? value.name || 'File selected' : 'Choose File'}
        </Text>
      </TouchableOpacity>
      {value && (
        <Text style={styles.fileName} numberOfLines={1}>
          {value.name}
        </Text>
      )}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  required: {
    color: '#ff3b30',
  },
  uploadButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  uploadButtonError: {
    borderColor: '#ff3b30',
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  fileName: {
    marginTop: 8,
    fontSize: 12,
    color: '#666',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 12,
    marginTop: 4,
  },
});
