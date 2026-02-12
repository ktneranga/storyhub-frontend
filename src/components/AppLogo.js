import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

const AppLogo = ({ size = 'small' }) => {
  const fontSize = size === 'large' ? 32 : 28;

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { fontSize }]}>Story</Text>
      <Text style={[styles.text, styles.highlight, { fontSize }]}>Hub</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontWeight: 'bold',
    color: colors.textDark,
  },
  highlight: {
    color: colors.primary,
    marginLeft: 4,
  },
});

export default AppLogo;
