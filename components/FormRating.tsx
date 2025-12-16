/**
 * Rating component (1-5 stars)
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface FormRatingProps {
  label: string;
  value: number;
  onChange: (rating: number) => void;
  error?: string;
  required?: boolean;
  containerStyle?: any;
}

export function FormRating({
  label,
  value,
  onChange,
  error,
  required = false,
  containerStyle,
}: FormRatingProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((rating) => (
          <TouchableOpacity
            key={rating}
            onPress={() => onChange(rating)}
            style={styles.starButton}
          >
            <Text style={[styles.star, value >= rating && styles.starFilled]}>
              ★
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.ratingText}>({value || 0}/5)</Text>
      </View>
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
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starButton: {
    padding: 4,
  },
  star: {
    fontSize: 32,
    color: '#ddd',
  },
  starFilled: {
    color: '#FFD700',
  },
  ratingText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#666',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 12,
    marginTop: 4,
  },
});
