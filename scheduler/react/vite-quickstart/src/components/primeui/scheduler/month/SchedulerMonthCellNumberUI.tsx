'use client';

import { memo } from 'react';
import { useSchedulerMonthDayCellContext, type SchedulerMonthDayCellContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

export const SchedulerMonthCellNumberUI = memo(function SchedulerMonthCellNumberUI(
    props: DivProps & Partial<Pick<SchedulerMonthDayCellContextValue, 'date' | 'dayNumber' | 'dayOfMonth' | 'dayNumberLabel' | 'dayOfMonthLabel' | 'isToday' | 'isOtherMonth' | 'eventCount'>>
) {
    const context = useSchedulerMonthDayCellContext({ optional: true });
    const { className, style, children, date, dayNumber, dayOfMonth, dayNumberLabel, dayOfMonthLabel, isToday, isOtherMonth, eventCount, ...attrs } = props;
    const cell = mergeDefined<SchedulerMonthDayCellContextValue>(context ?? {}, { date, dayNumber, dayOfMonth, dayNumberLabel, dayOfMonthLabel, isToday, isOtherMonth, eventCount });
    const displayNumber = cell.dayNumberLabel ?? cell.dayOfMonthLabel ?? cell.dayNumber ?? cell.dayOfMonth ?? cell.date?.getDate() ?? '';

    return (
        <span
            {...attrs}
            className={cx('scheduler-month-cell-number-ui', cell.isToday && 'scheduler-month-cell-number-ui-today', cell.isOtherMonth && 'scheduler-month-cell-number-ui-other-month', className)}
            style={style}
            data-slot="scheduler-month-cell-number-ui"
            data-today={cell.isToday ? '' : undefined}
            data-other-month={cell.isOtherMonth ? '' : undefined}
            data-event-count={cell.eventCount ?? undefined}
        >
            {children ?? displayNumber}
        </span>
    );
});
