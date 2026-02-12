import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';

const Chip = ({ label, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, isActive && styles.chipActive]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const ChipGroup = ({
  items,
  selectedItems = [],
  onSelect,
  multiSelect = false,
  horizontal = false,
  style,
}) => {
  const handleSelect = (item) => {
    if (multiSelect) {
      const isSelected = selectedItems.includes(item);
      const updated = isSelected
        ? selectedItems.filter(i => i !== item)
        : [...selectedItems, item];
      onSelect(updated);
    } else {
      onSelect(item);
    }
  };

  const isActive = (item) => {
    if (multiSelect) return selectedItems.includes(item);
    return selectedItems === item || selectedItems[0] === item;
  };

  if (horizontal) {
    return (
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={items}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Chip label={item} isActive={isActive(item)} onPress={() => handleSelect(item)} />
        )}
        contentContainerStyle={[styles.horizontalContainer, style]}
      />
    );
  }

  return (
    <View style={[styles.wrapContainer, style]}>
      {items.map((item) => (
        <Chip key={item} label={item} isActive={isActive(item)} onPress={() => handleSelect(item)} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  horizontalContainer: {
    paddingHorizontal: spacing.lg,
  },
  wrapContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.pill,
    backgroundColor: colors.chipInactive,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: colors.textGray,
    fontWeight: '500',
  },
  chipTextActive: {
    color: colors.white,
  },
});

export default ChipGroup;
