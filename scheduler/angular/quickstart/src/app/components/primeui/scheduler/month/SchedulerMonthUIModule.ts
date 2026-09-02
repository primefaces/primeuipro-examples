import { NgModule } from '@angular/core';

import { SchedulerMonthCellNumberUI } from './SchedulerMonthCellNumberUI';
import { SchedulerMonthHeaderCellUI } from './SchedulerMonthHeaderCellUI';

@NgModule({ imports: [SchedulerMonthCellNumberUI, SchedulerMonthHeaderCellUI], exports: [SchedulerMonthCellNumberUI, SchedulerMonthHeaderCellUI] })
export class SchedulerMonthUIModule {}
