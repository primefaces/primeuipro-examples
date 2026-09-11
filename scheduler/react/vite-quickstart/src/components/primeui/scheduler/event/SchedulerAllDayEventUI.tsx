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
            accentVar="--scheduler-all-day-event-ui-accent"
            colorVar="--scheduler-all-day-event-ui-color"
            timeColorVar="--scheduler-all-day-event-ui-time-color"
            markerClass="scheduler-all-day-event-ui-marker"
            contentClass="scheduler-month-event-ui-content"
            titleClass="scheduler-all-day-event-ui-title"
        />
    );
});
