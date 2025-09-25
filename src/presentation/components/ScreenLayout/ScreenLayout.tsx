import React, { FC, memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenLayoutProps extends React.PropsWithChildren {}

const ScreenLayout: FC<ScreenLayoutProps> = ({ children }) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 16) }]}
    >
      {children}
    </View>
  );
};
export default memo(ScreenLayout);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 10,
    backgroundColor: '#fff',
  },
});
