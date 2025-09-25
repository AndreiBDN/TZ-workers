import React, { FC, memo } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

interface LogoProps {
  uri: string;
  onPress?: () => void;
}

const Logo: FC<LogoProps> = ({ uri, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <Image style={styles.image} source={{ uri: uri }} />
    </Pressable>
  );
};
export default memo(Logo);

const styles = StyleSheet.create({
  image: { width: 50, height: 50, borderRadius: 50 },
});
