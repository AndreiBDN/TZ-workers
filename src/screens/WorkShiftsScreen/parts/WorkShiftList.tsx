import { IWorkShift } from 'app/models/WorkShifts/workShift';
import React, { FC, memo } from 'react';
import { FlatList, Text, View } from 'react-native';
import WorkShiftListItem from './WorkShiftListItem';

interface WorkShiftListProps {
  items: IWorkShift[];
  onPress: (item: IWorkShift) => void;
}

const WorkShiftList: FC<WorkShiftListProps> = ({ items, onPress }) => {
  return (
    <FlatList
      refreshing
      ListEmptyComponent={() => (
        <View style={{ padding: 10 }}>
          <Text>Нет данных</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      data={items}
      renderItem={({ item }) => (
        <WorkShiftListItem item={item} onPress={onPress} />
      )}
      keyExtractor={item => item.id}
    />
  );
};
export default memo(WorkShiftList);
