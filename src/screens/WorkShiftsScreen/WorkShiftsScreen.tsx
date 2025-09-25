import { useNavigation } from '@react-navigation/native';
import { ScreenNames } from 'app/constants/screenNames';
import useLocation from 'app/hooks/useLocation';
import { IWorkShift } from 'app/models/WorkShifts/workShift';
import ScreenLayout from 'app/presentation/components/ScreenLayout/ScreenLayout';
import { RootNavProp } from 'app/presentation/navigation/types/types';
import { observer } from 'mobx-react-lite';
import React, { FC, useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import WorkShiftsScreenViewModel from './WorkShiftsScreenViewModel';
import WorkShiftList from './parts/WorkShiftList';

interface WorkShiftsScreenProps {}

const WorkShiftsScreen: FC<WorkShiftsScreenProps> = ({}) => {
  const { navigate } = useNavigation<RootNavProp>();
  const { fetchWorkShifts, workShifts, isLoading } = useMemo(
    () => WorkShiftsScreenViewModel,
    [],
  );
  const { isGettingLocation, locationStatus, coords } = useLocation();

  useEffect(() => {
    if (coords) {
      fetchWorkShifts(coords);
    }
  }, [coords]);

  const handleNavigateToWorkShift = useCallback((item: IWorkShift) => {
    navigate(ScreenNames.WorkShiftDetail, { item });
  }, []);

  if (isGettingLocation) {
    return <Text>Подождите, получаем ваше местоположение</Text>;
  }
  return (
    <ScreenLayout>
      {isLoading && <ActivityIndicator size="large" />}
      <WorkShiftList items={workShifts} onPress={handleNavigateToWorkShift} />
    </ScreenLayout>
  );
};
export default observer(WorkShiftsScreen);
