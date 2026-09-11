'use client';

import { memo } from 'react';
import { useSchedulerAgendaDateHeaderContext, type SchedulerAgendaDateHeaderContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

export const SchedulerAgendaDateHeaderUI = memo(function SchedulerAgendaDateHeaderUI(props: Partial<SchedulerAgendaDateHeaderContextValue> & DivProps) {
    const context = useSchedulerAgendaDateHeaderContext({ optional: true });
    const { className, style, children, date, formattedDate, dayName, eventCount, eventCountText, isToday, ...attrs } = props;
    const header = mergeDefined<SchedulerAgendaDateHeaderContextValue>(context ?? {}, { date, formattedDate, dayName, eventCount, eventCountText, isToday });

    return (
        <div
            {...attrs}
            className={cx('scheduler-agenda-date-header-ui sticky top-0 z-10 flex min-w-0 items-center gap-3 border-b border-surface-200 bg-white px-4 py-3 text-surface-950 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0', className)}
            style={style}
            data-today={header.isToday ? '' : undefined}
            data-event-count={header.eventCount}
        >
            {children ?? (
                <>
                    <div className={cx('scheduler-agenda-date-header-ui-main min-w-0 flex-1')}>
                        <span className={cx('scheduler-agenda-date-header-ui-day block truncate text-xs font-bold uppercase text-surface-500 dark:text-surface-400', header.isToday && 'text-primary')}>{header.dayName}</span>
                        <span className={cx('scheduler-agenda-date-header-ui-date block truncate text-sm font-semibold')}>{header.formattedDate}</span>
                    </div>
                    <span
                        className={cx('scheduler-agenda-date-header-ui-count inline-flex min-w-7 items-center justify-center rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-xs font-bold text-surface-800 dark:text-surface-100')}
                    >
                        {header.eventCountText ?? header.eventCount ?? 0}
                    </span>
                </>
            )}
        </div>
    );
});
