import { NgModule } from '@angular/core';
import { SchedulerMonthEventUI } from './SchedulerMonthEventUI';
import { SchedulerAgendaEventUI, SchedulerAllDayEventUI, SchedulerEventUI, SchedulerTimeGridEventUI, SchedulerTimelineEventUI } from './SchedulerEventPartsUI';

const EVENT_UI_PARTS = [SchedulerEventUI, SchedulerAgendaEventUI, SchedulerAllDayEventUI, SchedulerMonthEventUI, SchedulerTimeGridEventUI, SchedulerTimelineEventUI] as const;

@NgModule({ imports: [...EVENT_UI_PARTS], exports: [...EVENT_UI_PARTS] })
export class SchedulerEventUIModule {}
