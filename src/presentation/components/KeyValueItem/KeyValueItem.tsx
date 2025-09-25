import React, { FC, memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface KeyValueItemProps {
  label: string;
  value?: string | number;
}

const KeyValueItem: FC<KeyValueItemProps> = ({ label, value }) => {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.label}>{label}:</Text>
      <Text>{value || '-'}</Text>
    </View>
  );
};
export default memo(KeyValueItem);

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoItem: {
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});
