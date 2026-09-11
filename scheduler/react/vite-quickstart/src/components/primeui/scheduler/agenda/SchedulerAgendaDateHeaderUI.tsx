'use client';

import { memo } from 'react';
import { Badge } from '@primereact/ui/badge';
import { useSchedulerAgendaDateHeaderContext, type SchedulerAgendaDateHeaderContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

export const SchedulerAgendaDateHeaderUI = memo(function SchedulerAgendaDateHeaderUI(props: Partial<SchedulerAgendaDateHeaderContextValue> & DivProps) {
    const context = useSchedulerAgendaDateHeaderContext({ optional: true });
    const { className, style, children, date, formattedDate, dayName, eventCount, eventCountText, isToday, ...attrs } = props;
    const header = mergeDefined<SchedulerAgendaDateHeaderContextValue>(context ?? {}, { date, formattedDate, dayName, eventCount, eventCountText, isToday });

    return (
        <div {...attrs} className={cx('scheduler-agenda-date-header-ui', className)} style={style} data-today={header.isToday ? '' : undefined} data-event-count={header.eventCount}>
            {children ?? (
                <>
                    <div className="scheduler-agenda-date-header-ui-main">
                        <span className="scheduler-agenda-date-header-ui-day">{header.dayName}</span>
                        <span className="scheduler-agenda-date-header-ui-date">{header.formattedDate}</span>
                    </div>
                    <Badge className="scheduler-agenda-date-header-ui-count">{header.eventCountText ?? header.eventCount ?? 0}</Badge>
                </>
            )}
        </div>
    );
});
