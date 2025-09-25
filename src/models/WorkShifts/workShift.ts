import { ICoordinates } from '../common/coordinates';
import { IWorkType } from './workType';

export interface IWorkShift {
  id: string;
  logo: string;
  coordinates: ICoordinates;
  address: string;
  companyName: string;
  dateStartByCity: string;
  timeStartByCity: string;
  timeEndByCity: string;
  currentWorkers: number;
  planWorkers: number;
  workTypes: IWorkType[];
  priceWorker: number;
  bonusPriceWorker: number;
  customerFeedbacksCount: string;
  customerRating: number;
  isPromotionEnabled: boolean;
}
