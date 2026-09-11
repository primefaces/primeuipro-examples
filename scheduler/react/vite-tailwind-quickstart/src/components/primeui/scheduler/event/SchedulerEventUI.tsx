'use client';

import { memo } from 'react';
import { useSchedulerEventContext } from '@primeui/react-scheduler';
import { SchedulerAgendaEventUI } from './SchedulerAgendaEventUI';
import { SchedulerAllDayEventUI } from './SchedulerAllDayEventUI';
import { SchedulerMonthEventUI } from './SchedulerMonthEventUI';
import { SchedulerTimeGridEventUI } from './SchedulerTimeGridEventUI';
import { SchedulerTimelineEventUI } from './SchedulerTimelineEventUI';
import type { EventUiProps } from './eventUiUtils';

export const SchedulerEventUI = memo(function SchedulerEventUI(props: EventUiProps) {
    const context = useSchedulerEventContext({ optional: true });

    if (context?.surface === 'time-grid') return <SchedulerTimeGridEventUI {...props} />;

    if (context?.surface === 'all-day') return <SchedulerAllDayEventUI {...props} />;

    if (context?.surface === 'timeline' || context?.surface === 'timeline-year') return <SchedulerTimelineEventUI {...props} year={context.surface === 'timeline-year'} />;

    if (context?.surface === 'agenda') return <SchedulerAgendaEventUI {...props} />;

    return <SchedulerMonthEventUI {...props} />;
});
