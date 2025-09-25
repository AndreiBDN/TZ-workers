import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenNames } from 'app/constants/screenNames';

export type RootNavigatorParamsList = {
  [ScreenNames.WorkShiftsList]: undefined;
  [ScreenNames.WorkShiftDetail]: {
    item: IWorkShift;
  };
};

export type RootNavProp = NativeStackNavigationProp<RootNavigatorParamsList>;

export type NavigateRouteProp<T> = RouteProp<RootNavigatorParamsList, T>;

export type RootRouteProps<RouteName extends keyof ScreenParamList> = RouteProp<
  ScreenParamList,
  RouteName
>;
