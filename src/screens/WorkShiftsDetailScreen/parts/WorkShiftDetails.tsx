import { IWorkShift } from 'app/models/WorkShifts/workShift';
import { KeyValueItem } from 'app/presentation/components/KeyValueItem';
import { Logo } from 'app/presentation/components/Logo';
import React, { FC, memo } from 'react';
import { ScrollView, View } from 'react-native';

interface WorkShiftDetailsProps {
  item: IWorkShift;
}

const WorkShiftDetails: FC<WorkShiftDetailsProps> = ({ item }) => {
  return (
    <ScrollView>
      <Logo uri={item.logo} />
      <View>
        <KeyValueItem label={'Компания'} value={item.companyName} />
        <KeyValueItem label={'Адрес'} value={item.address} />
        <KeyValueItem
          label={'Дата начала смены'}
          value={item.dateStartByCity}
        />
        <KeyValueItem
          label={'Время начала смены'}
          value={item.timeStartByCity}
        />
        <KeyValueItem label={'Время конца смены'} value={item.timeEndByCity} />
        <KeyValueItem label={'Уже набрано'} value={`${item.currentWorkers}`} />
        <KeyValueItem label={'Требуется'} value={`${item.planWorkers}`} />
        <KeyValueItem
          label={'Тип услуги'}
          value={`${item.workTypes.map(item => item.name).join(', ')}`}
        />
        <KeyValueItem
          label={'сумма выплаты за смену (в рублях)'}
          value={`${item.priceWorker}`}
        />
        <KeyValueItem
          label={'Количество отзывов'}
          value={`${item.customerFeedbacksCount}`}
        />
        <KeyValueItem label={'Рейтинг'} value={`${item.customerRating}`} />
        <KeyValueItem label="Компания" value={item.companyName} />
      </View>
    </ScrollView>
  );
};
export default memo(WorkShiftDetails);
