import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({ children, style }) => {
  return (
    <LinearGradient
      colors={['#ffffff', '#fffafc', '#ffffff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.cardGradient, style]}
    >
      <View style={styles.cardInner}>
        {children}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  cardGradient: {
    borderRadius: 30,
    shadowColor: '#c44569',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
    marginVertical: 10,
  },
  cardInner: {
    padding: 28,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
});

export default Card;