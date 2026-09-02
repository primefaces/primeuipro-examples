import { NgModule } from '@angular/core';
import { SchedulerResourceAggregateBadgeUI, SchedulerResourceColumnHeaderUI, SchedulerResourceHeaderUI, SchedulerResourceRowUI } from './SchedulerResourcePartsUI';

const RESOURCE_UI_PARTS = [SchedulerResourceHeaderUI, SchedulerResourceRowUI, SchedulerResourceColumnHeaderUI, SchedulerResourceAggregateBadgeUI] as const;

@NgModule({ imports: [...RESOURCE_UI_PARTS], exports: [...RESOURCE_UI_PARTS] })
export class SchedulerResourceUIModule {}
