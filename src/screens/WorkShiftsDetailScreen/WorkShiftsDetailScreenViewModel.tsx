import { IWorkShift } from 'app/models/WorkShifts/workShift';
import { makeAutoObservable } from 'mobx';

export class WorkShiftsDetailScreenViewModel {
  constructor(workShift: IWorkShift) {
    this.currentWorkShift = workShift;
    makeAutoObservable(this);
  }

  currentWorkShift: IWorkShift = {} as IWorkShift;

  getWorkShift = (workShift: IWorkShift) => {
    this.currentWorkShift = workShift;
  };
}
