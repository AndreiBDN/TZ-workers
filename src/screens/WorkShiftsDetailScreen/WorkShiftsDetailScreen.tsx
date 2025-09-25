import { useRoute } from '@react-navigation/native';
import { ScreenNames } from 'app/constants/screenNames';
import ScreenLayout from 'app/presentation/components/ScreenLayout/ScreenLayout';
import { NavigateRouteProp } from 'app/presentation/navigation/types/types';
import { observer } from 'mobx-react-lite';
import React, { FC } from 'react';
import { WorkShiftsDetailScreenViewModel } from './WorkShiftsDetailScreenViewModel';
import WorkShiftDetails from './parts/WorkShiftDetails';

interface WorkShiftsDetailScreenProps {}

const WorkShiftsDetailScreen: FC<WorkShiftsDetailScreenProps> = ({}) => {
  const { item } =
    useRoute<NavigateRouteProp<ScreenNames.WorkShiftDetail>>().params;

  const { currentWorkShift } = new WorkShiftsDetailScreenViewModel(item);

  return (
    <ScreenLayout>
      <WorkShiftDetails item={currentWorkShift} />
    </ScreenLayout>
  );
};
export default observer(WorkShiftsDetailScreen);
