import { WorkShiftsService } from 'app/data/WorkShiftsService';
import { ICoordinates } from 'app/models/common/coordinates';
import { IWorkShift } from 'app/models/WorkShifts/workShift';
import { makeAutoObservable, runInAction } from 'mobx';
class WorkShiftsScreenViewModel {
  constructor() {
    makeAutoObservable(this);
  }
  isLoading: boolean = false;
  workShifts: IWorkShift[] = [];

  fetchWorkShifts = async (coords: ICoordinates) => {
    this.isLoading = true;
    const response = await WorkShiftsService.getWorkShiftsByCoords(coords);
    runInAction(() => {
      this.workShifts = response;
      this.isLoading = false;
    });
  };
}

export default new WorkShiftsScreenViewModel();
