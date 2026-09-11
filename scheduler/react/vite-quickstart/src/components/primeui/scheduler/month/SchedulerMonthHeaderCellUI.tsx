'use client';

import { memo, type ReactNode } from 'react';
import { useSchedulerMonthHeaderCellContext, type SchedulerMonthHeaderCellContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

export const SchedulerMonthHeaderCellUI = memo(function SchedulerMonthHeaderCellUI(props: DivProps & Partial<SchedulerMonthHeaderCellContextValue> & { label?: ReactNode; weekdays?: string[] }) {
    const context = useSchedulerMonthHeaderCellContext({ optional: true });
    const { className, style, children, label, weekdays, dayIndex, dayName, dayNameShort, isWeekend, ...attrs } = props;
    const header = mergeDefined<SchedulerMonthHeaderCellContextValue>(context ?? {}, { dayIndex, dayName, dayNameShort, isWeekend });
    const items = weekdays ?? (label !== undefined ? [label] : header.dayNameShort !== undefined ? [header.dayNameShort] : header.dayName !== undefined ? [header.dayName] : []);

    return (
        <span
            {...attrs}
            className={cx('scheduler-month-header-cell-ui', header.isWeekend && 'scheduler-month-header-cell-ui-weekend', className)}
            style={style}
            data-slot="scheduler-month-header-cell-ui"
            data-weekend={header.isWeekend ? '' : undefined}
        >
            {children ??
                items.map((item, index) => (
                    <span key={`${String(item)}-${index}`} className="scheduler-month-header-cell-ui-item">
                        {item}
                    </span>
                ))}
        </span>
    );
});
