import React from 'react';
import {
  TextInput,
  StyleSheet,
  View,
  Text,
} from 'react-native';

interface CustomInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  label?: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  label,
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#d4a5b9"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    marginBottom: 8,
    fontWeight: '500',
    fontSize: 14,
    color: '#c97a9c',
    letterSpacing: 0.3,
  },
  inputWrapper: {
    backgroundColor: '#fff8fa',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f7dee6',
    overflow: 'hidden',
  },
  input: {
    padding: 14,
    fontSize: 15,
    color: '#5a3d4a',
  },
});

export default CustomInput;