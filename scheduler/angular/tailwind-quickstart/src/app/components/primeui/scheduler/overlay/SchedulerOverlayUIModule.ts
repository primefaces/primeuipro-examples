import { NgModule } from '@angular/core';
import { SchedulerContextMenuUI, SchedulerEventPopoverUI, SchedulerMorePopoverUI, SchedulerQuickInfoUI } from './SchedulerOverlayPartsUI';

const OVERLAY_UI_PARTS = [SchedulerContextMenuUI, SchedulerEventPopoverUI, SchedulerMorePopoverUI, SchedulerQuickInfoUI] as const;

@NgModule({ imports: [...OVERLAY_UI_PARTS], exports: [...OVERLAY_UI_PARTS] })
export class SchedulerOverlayUIModule {}
