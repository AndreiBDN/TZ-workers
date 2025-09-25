import { ICoordinates } from 'app/models/common/coordinates';
import { IWorkShift } from 'app/models/WorkShifts/workShift';
import api from 'app/services/ApiService';
import { AxiosResponse } from 'axios';

export class WorkShiftsService {
  static async getWorkShiftsByCoords(coords: ICoordinates) {
    try {
      const response: AxiosResponse<{ data: IWorkShift[] }> = await api(
        `shifts/map-list-unauthorized?latitude=${coords.latitude}&longitude=${coords.longitude}`,
      );
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }
}
