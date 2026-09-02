import { NgModule } from '@angular/core';

import { SchedulerAgendaEventUI } from './SchedulerAgendaEventUI';
import { SchedulerAllDayEventUI } from './SchedulerAllDayEventUI';
import { SchedulerEventUI } from './SchedulerEventUI';
import { SchedulerMonthEventUI } from './SchedulerMonthEventUI';
import { SchedulerTimeGridEventUI } from './SchedulerTimeGridEventUI';
import { SchedulerTimelineEventUI } from './SchedulerTimelineEventUI';

const EVENT_UI_PARTS = [SchedulerEventUI, SchedulerAgendaEventUI, SchedulerAllDayEventUI, SchedulerMonthEventUI, SchedulerTimeGridEventUI, SchedulerTimelineEventUI] as const;

@NgModule({ imports: [...EVENT_UI_PARTS], exports: [...EVENT_UI_PARTS] })
export class SchedulerMonthEventUIModule {}
