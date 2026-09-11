'use client';

import { memo } from 'react';
import { SchedulerSurfaceEventUI } from './SchedulerSurfaceEventUI';
import type { EventUiProps } from './eventUiUtils';

export const SchedulerTimeGridEventUI = memo(function SchedulerTimeGridEventUI(props: EventUiProps) {
    return (
        <SchedulerSurfaceEventUI
            {...props}
            surface="time-grid"
            rootClass="scheduler-time-grid-event-ui"
            rootStyles="[color-scheme:light] dark:[color-scheme:dark] relative grid h-full min-h-0 min-w-0 items-start gap-1 overflow-hidden rounded-md border text-xs shadow-sm"
            badgeClass="absolute end-1 top-1 rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast"
            accentVar="--scheduler-time-grid-event-ui-accent"
            colorVar="--scheduler-time-grid-event-ui-color"
            timeColorVar="--scheduler-time-grid-event-ui-time-color"
            markerClass="scheduler-time-grid-event-ui-marker h-full min-h-3 rounded-full bg-[var(--scheduler-time-grid-event-ui-accent)]"
            contentClass="scheduler-time-grid-event-ui-content min-w-0 overflow-hidden"
            titleClass="scheduler-time-grid-event-ui-title block truncate font-semibold leading-tight"
            timeClass="scheduler-time-grid-event-ui-time block truncate text-[0.68rem] leading-tight text-surface-500 dark:text-surface-400"
        />
    );
});
