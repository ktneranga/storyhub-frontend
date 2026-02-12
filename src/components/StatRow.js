import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';

const StatRow = ({
  stats,
  iconColor = colors.textGray,
  textColor = colors.textGray,
  iconSize = 14,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.item}>
          <Ionicons name={stat.icon} size={iconSize} color={iconColor} />
          <Text style={[styles.text, { color: textColor, fontSize: iconSize === 14 ? 12 : 14 }]}>
            {stat.value}
            {stat.label ? ` ${stat.label}` : ''}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  text: {
    marginLeft: spacing.xs,
  },
});

export default StatRow;
