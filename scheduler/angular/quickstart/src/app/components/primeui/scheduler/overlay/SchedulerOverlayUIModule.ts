import { NgModule } from '@angular/core';
import { SchedulerContextMenuUI } from './SchedulerContextMenuUI';
import { SchedulerEventPopoverUI } from './SchedulerEventPopoverUI';
import { SchedulerMorePopoverUI } from './SchedulerMorePopoverUI';
import { SchedulerQuickInfoUI } from './SchedulerQuickInfoUI';

const OVERLAY_UI_PARTS = [SchedulerContextMenuUI, SchedulerEventPopoverUI, SchedulerMorePopoverUI, SchedulerQuickInfoUI] as const;

@NgModule({ imports: [...OVERLAY_UI_PARTS], exports: [...OVERLAY_UI_PARTS] })
export class SchedulerOverlayUIModule {}
