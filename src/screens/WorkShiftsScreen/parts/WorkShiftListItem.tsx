import { IWorkShift } from 'app/models/WorkShifts/workShift';
import { KeyValueItem } from 'app/presentation/components/KeyValueItem';
import React, { FC, memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface WorkShiftListItemProps {
  item: IWorkShift;
  onPress: (item: IWorkShift) => void;
}

const WorkShiftListItem: FC<WorkShiftListItemProps> = ({ item, onPress }) => {
  const {
    companyName,
    priceWorker,
    customerRating,
    dateStartByCity,
    timeStartByCity,
    timeEndByCity,
    planWorkers,
    currentWorkers,
  } = item;
  return (
    <Pressable onPress={() => onPress(item)}>
      <View
        style={[
          styles.container,
          {
            backgroundColor:
              currentWorkers < planWorkers ? '#9fedcbff' : '#ccdeecff',
          },
        ]}
      >
        <Text style={styles.label}>{companyName}</Text>
        <KeyValueItem label="Дата" value={`${dateStartByCity}`} />
        <KeyValueItem
          label="Время"
          value={`${timeStartByCity} - ${timeEndByCity}`}
        />
        <KeyValueItem label="Адрес" value={companyName} />
        <KeyValueItem
          label="сумма выплаты за смену (в рублях)"
          value={`${priceWorker} руб.`}
        />
        <KeyValueItem
          label="Требуется человек"
          value={
            planWorkers - currentWorkers < 1
              ? '-'
              : `${planWorkers - currentWorkers}`
          }
        />
        <KeyValueItem label="Рейтинг клиентов" value={`${customerRating}`} />
      </View>
    </Pressable>
  );
};
export default memo(WorkShiftListItem);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ccdeecff',
    borderRadius: 10,
    justifyContent: 'center',
    padding: 10,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
