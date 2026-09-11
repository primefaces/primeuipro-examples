'use client';

import { memo } from 'react';
import { useSchedulerResourceColumnHeaderContext, type SchedulerResourceColumnHeaderContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps, StyleVars } from './resourceUiUtils';

export const SchedulerResourceColumnHeaderUI = memo(function SchedulerResourceColumnHeaderUI(props: Partial<SchedulerResourceColumnHeaderContextValue> & DivProps) {
    const context = useSchedulerResourceColumnHeaderContext({ optional: true });
    const { className, style, children, resource, title, color, depth, colspan, isLeaf, date, eventCount, capacityInfo, capacityLabel, capacityStatus, isConstrained, ...attrs } = props;
    const header = mergeDefined<SchedulerResourceColumnHeaderContextValue>(context ?? {}, { resource, title, color, depth, colspan, isLeaf, date, eventCount, capacityInfo, capacityLabel, capacityStatus, isConstrained });
    const rootStyle: StyleVars = { '--scheduler-resource-column-header-ui-color': header.color ?? header.resource?.eventColor ?? 'var(--p-primary-color)', ...style };
    const eventCountLabel = header.eventCount ? `${header.eventCount} ${header.eventCount === 1 ? 'event' : 'events'}` : null;
    const showMeta = Boolean(eventCountLabel || header.capacityLabel);

    return (
        <span
            {...attrs}
            className={cx(
                'scheduler-resource-column-header-ui inline-flex max-w-full items-center justify-center gap-1.5 px-2 text-center text-sm text-surface-800 dark:text-surface-100',
                header.isLeaf === false && 'scheduler-resource-column-header-ui-parent font-bold',
                header.isConstrained && 'scheduler-resource-column-header-ui-constrained text-red-600 dark:text-red-300',
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    {header.isLeaf !== false && <span className={cx('scheduler-resource-column-header-ui-marker size-2 shrink-0 rounded-full ring-4 ring-primary/10 bg-[var(--scheduler-resource-column-header-ui-color)]')} aria-hidden="true" />}
                    <span className={cx('scheduler-resource-column-header-ui-body contents')}>
                        <span className={cx('scheduler-resource-column-header-ui-title min-w-0 truncate font-semibold')}>{header.title ?? header.resource?.title}</span>
                        {showMeta && (
                            <span className={cx('scheduler-resource-column-header-ui-meta hidden shrink-0 items-center gap-1 text-xs font-semibold text-surface-500 dark:text-surface-400 sm:inline-flex')}>
                                {eventCountLabel && <span className={cx('scheduler-resource-column-header-ui-meta-item truncate')}>{eventCountLabel}</span>}
                                {header.capacityLabel && <span className={cx('scheduler-resource-column-header-ui-meta-item truncate')}>{header.capacityLabel}</span>}
                            </span>
                        )}
                    </span>
                </>
            )}
        </span>
    );
});
