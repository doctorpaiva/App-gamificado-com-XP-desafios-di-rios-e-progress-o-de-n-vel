import React from 'react';
import { StyleSheet, View } from 'react-native';
import Shimmer from './Shimmer';

type Props = {
  width?: number | string;
  height?: number;
  radius?: number;
  style?: any;
};

export default function SkeletonBox({
  width = '100%',
  height = 14,
  radius = 6,
  style,
}: Props) {
  return (
    <View style={style}>
      <Shimmer
        width={width}
        height={height}
        borderRadius={radius}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
