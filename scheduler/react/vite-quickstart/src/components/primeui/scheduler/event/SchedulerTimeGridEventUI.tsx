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
            accentVar="--scheduler-time-grid-event-ui-accent"
            colorVar="--scheduler-time-grid-event-ui-color"
            timeColorVar="--scheduler-time-grid-event-ui-time-color"
            markerClass="scheduler-time-grid-event-ui-marker"
            contentClass="scheduler-time-grid-event-ui-content"
            titleClass="scheduler-time-grid-event-ui-title"
            timeClass="scheduler-time-grid-event-ui-time"
        />
    );
});
