'use client';

import { memo } from 'react';
import { SchedulerSurfaceEventUI } from './SchedulerSurfaceEventUI';
import type { EventUiProps } from './eventUiUtils';

export const SchedulerAllDayEventUI = memo(function SchedulerAllDayEventUI(props: EventUiProps) {
    return (
        <SchedulerSurfaceEventUI
            {...props}
            surface="all-day"
            rootClass="scheduler-all-day-event-ui"
            rootStyles="[color-scheme:light] dark:[color-scheme:dark] flex h-full min-w-0 items-center gap-1.5 overflow-hidden rounded-md border px-2 py-1 text-xs shadow-sm"
            badgeClass="ms-auto rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast"
            accentVar="--scheduler-all-day-event-ui-accent"
            colorVar="--scheduler-all-day-event-ui-color"
            timeColorVar="--scheduler-all-day-event-ui-time-color"
            markerClass="scheduler-all-day-event-ui-marker h-full min-h-3 w-0.5 shrink-0 rounded-full bg-[var(--scheduler-all-day-event-ui-accent)]"
            contentClass="scheduler-month-event-ui-content contents"
            titleClass="scheduler-all-day-event-ui-title truncate font-semibold"
        />
    );
});
