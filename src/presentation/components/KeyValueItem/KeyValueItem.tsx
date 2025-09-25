import React, { FC, memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface KeyValueItemProps {
  label: string;
  value?: string;
}

const KeyValueItem: FC<KeyValueItemProps> = ({ label, value }) => {
  return (
    <View style={styles.infoItem}>
      <Text>{label}:</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
