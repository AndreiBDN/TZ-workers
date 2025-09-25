import useLocation from 'app/hooks/useLocation';
import React, { FC } from 'react';
import { Text, View } from 'react-native';

interface WorkShiftsScreenProps {}

const WorkShiftsScreen: FC<WorkShiftsScreenProps> = ({}) => {
  const { isGettingLocation, locationStatus, coords } = useLocation();
  return (
    <View>
      <Text>WorkSList</Text>
    </View>
  );
};
export default WorkShiftsScreen;
