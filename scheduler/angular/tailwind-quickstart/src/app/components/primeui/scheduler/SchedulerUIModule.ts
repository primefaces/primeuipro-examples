import { NgModule } from '@angular/core';

import { SchedulerAgendaUIModule } from './agenda';
import { SchedulerCategoryLegendUIModule } from './category-legend';
import { SchedulerEventUIModule } from './event';
import { SchedulerMonthUIModule } from './month';
import { SchedulerOverlayUIModule } from './overlay';
import { SchedulerResourceUIModule } from './resource';
import { SchedulerSelectionToolbarUIModule } from './selection-toolbar';
import { SchedulerToolbarUIModule } from './toolbar';

const SCHEDULER_UI_MODULES = [
    SchedulerAgendaUIModule,
    SchedulerCategoryLegendUIModule,
    SchedulerEventUIModule,
    SchedulerMonthUIModule,
    SchedulerOverlayUIModule,
    SchedulerResourceUIModule,
    SchedulerSelectionToolbarUIModule,
    SchedulerToolbarUIModule
] as const;

@NgModule({ imports: [...SCHEDULER_UI_MODULES], exports: [...SCHEDULER_UI_MODULES] })
export class SchedulerUIModule {}
