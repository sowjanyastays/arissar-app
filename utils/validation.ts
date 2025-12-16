/**
 * Validation utilities for registration forms
 */

import { ValidationError } from '@/types/registration';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone: string): boolean => {
  // Indian phone number format: 10 digits
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

export const validatePAN = (pan: string): boolean => {
  // PAN format: AAAAA9999A
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan.toUpperCase());
};

export const validatePassword = (password: string): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (password.length < 8) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters long' });
  }
  if (!/[A-Z]/.test(password)) {
    errors.push({ field: 'password', message: 'Password must contain at least one uppercase letter' });
  }
  if (!/[a-z]/.test(password)) {
    errors.push({ field: 'password', message: 'Password must contain at least one lowercase letter' });
  }
  if (!/[0-9]/.test(password)) {
    errors.push({ field: 'password', message: 'Password must contain at least one number' });
  }

  return errors;
};

export const validateRequired = (value: any, fieldName: string): ValidationError | null => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { field: fieldName, message: `${fieldName} is required` };
  }
  return null;
};

export const validateMinValue = (
  value: number,
  min: number,
  fieldName: string
): ValidationError | null => {
  if (value < min) {
    return { field: fieldName, message: `${fieldName} must be at least ${min}` };
  }
  return null;
};

export const validateMaxValue = (
  value: number,
  max: number,
  fieldName: string
): ValidationError | null => {
  if (value > max) {
    return { field: fieldName, message: `${fieldName} must not exceed ${max}` };
  }
  return null;
};

export const validateFileSize = (
  file: File | null,
  maxSizeMB: number,
  fieldName: string
): ValidationError | null => {
  if (!file) {
    return { field: fieldName, message: `${fieldName} is required` };
  }

  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      field: fieldName,
      message: `${fieldName} must be smaller than ${maxSizeMB}MB`
    };
  }

  return null;
};

export const validateFileType = (
  file: File | null,
  allowedTypes: string[],
  fieldName: string
): ValidationError | null => {
  if (!file) {
    return { field: fieldName, message: `${fieldName} is required` };
  }

  if (!allowedTypes.includes(file.type)) {
    return {
      field: fieldName,
      message: `${fieldName} must be one of: ${allowedTypes.join(', ')}`
    };
  }

  return null;
};

export const validateRating = (
  rating: number,
  fieldName: string
): ValidationError | null => {
  if (rating < 1 || rating > 5) {
    return { field: fieldName, message: `${fieldName} must be between 1 and 5` };
  }
  return null;
};

export const validateAge = (age: number): ValidationError | null => {
  if (age < 0 || age > 150) {
    return { field: 'age', message: 'Please enter a valid age' };
  }
  if (age < 18) {
    return { field: 'age', message: 'You must be at least 18 years old' };
  }
  return null;
};

export const validateCommonFields = (data: any): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Check userName
  const userNameError = validateRequired(data.userName, 'User Name');
  if (userNameError) {
    errors.push(userNameError);
  }

  // Check name
  const nameError = validateRequired(data.name, 'Name');
  if (nameError) {
    errors.push(nameError);
  }

  // Check email
  const emailError = validateRequired(data.email, 'Email');
  if (emailError) {
    errors.push(emailError);
  } else if (!validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address' });
  }

  // Check phone number
  const phoneError = validateRequired(data.phoneNumber, 'Phone Number');
  if (phoneError) {
    errors.push(phoneError);
  } else if (!validatePhoneNumber(data.phoneNumber)) {
    errors.push({ field: 'phoneNumber', message: 'Please enter a valid 10-digit phone number' });
  }

  // Check address
  const addressError = validateRequired(data.address, 'Address');
  if (addressError) {
    errors.push(addressError);
  }

  // Check account type
  const accountTypeError = validateRequired(data.accountType, 'Account Type');
  if (accountTypeError) {
    errors.push(accountTypeError);
  }

  // Check password
  if (data.password) {
    const passwordErrors = validatePassword(data.password);
    errors.push(...passwordErrors);
  } else {
    errors.push({ field: 'password', message: 'Password is required' });
  }

  return errors;
};
