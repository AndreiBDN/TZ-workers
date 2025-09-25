import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenNames } from 'app/constants/screenNames';
import { WorkShiftsDetailScreen } from 'app/screens/WorkShiftsDetailScreen';
import { WorkShiftsScreen } from 'app/screens/WorkShiftsScreen';
import React, { FC } from 'react';
import { RootNavigatorParamsList } from '../types/types';

interface MainNavigatorProps {}

const Stack = createNativeStackNavigator<RootNavigatorParamsList>();
const MainNavigator: FC<MainNavigatorProps> = ({}) => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerTitle: 'Список смен',
        }}
        name={ScreenNames.WorkShiftsList}
        component={WorkShiftsScreen}
      />
      <Stack.Screen
        options={{
          headerTitle: 'Детали смены',
        }}
        name={ScreenNames.WorkShiftDetail}
        component={WorkShiftsDetailScreen}
      />
    </Stack.Navigator>
  );
};

export default MainNavigator;
