import { NgModule } from '@angular/core';
import { SchedulerResourceAggregateBadgeUI } from './SchedulerResourceAggregateBadgeUI';
import { SchedulerResourceColumnHeaderUI } from './SchedulerResourceColumnHeaderUI';
import { SchedulerResourceHeaderUI } from './SchedulerResourceHeaderUI';
import { SchedulerResourceRowUI } from './SchedulerResourceRowUI';

const RESOURCE_UI_PARTS = [SchedulerResourceHeaderUI, SchedulerResourceRowUI, SchedulerResourceColumnHeaderUI, SchedulerResourceAggregateBadgeUI] as const;

@NgModule({ imports: [...RESOURCE_UI_PARTS], exports: [...RESOURCE_UI_PARTS] })
export class SchedulerResourceUIModule {}
