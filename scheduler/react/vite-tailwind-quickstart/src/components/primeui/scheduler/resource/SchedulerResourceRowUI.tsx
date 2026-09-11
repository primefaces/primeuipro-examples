'use client';

import { memo } from 'react';
import { useSchedulerResourceGroupContext, useSchedulerResourceRowContext, type SchedulerResourceRowContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps, StyleVars } from './resourceUiUtils';

export const SchedulerResourceRowUI = memo(function SchedulerResourceRowUI(props: Partial<SchedulerResourceRowContextValue> & DivProps) {
    const rowContext = useSchedulerResourceRowContext({ optional: true });
    const groupContext = useSchedulerResourceGroupContext({ optional: true });
    const { className, style, children, resource, title, color, depth, expanded, isExpanded, collapsible, hasChildren, toggle, isAggregated, aggregateCount, capacityInfo, capacityLabel, capacityStatus, isConstrained, ...attrs } = props;
    const row = mergeDefined<SchedulerResourceRowContextValue>(groupContext ?? rowContext ?? {}, {
        resource,
        title,
        color,
        depth,
        expanded,
        isExpanded,
        collapsible,
        hasChildren,
        toggle,
        isAggregated,
        aggregateCount,
        capacityInfo,
        capacityLabel,
        capacityStatus,
        isConstrained
    });
    const markerStyle: StyleVars = { '--scheduler-resource-row-ui-color': row.color ?? row.resource?.eventColor ?? 'var(--p-primary-color)' };

    return (
        <span
            {...attrs}
            className={cx(
                'scheduler-resource-row-ui inline-flex max-w-full items-center gap-1.5 text-sm text-surface-800 dark:text-surface-100',
                row.hasChildren && 'scheduler-resource-row-ui-parent font-bold',
                row.isAggregated && 'scheduler-resource-row-ui-aggregate text-primary',
                row.isConstrained && 'scheduler-resource-row-ui-constrained text-red-600 dark:text-red-300',
                className
            )}
            style={{ ...markerStyle, ...style }}
        >
            {children ?? (
                <>
                    <span className={cx('scheduler-resource-row-ui-marker size-2 shrink-0 rounded-full bg-[var(--scheduler-resource-row-ui-color)]')} aria-hidden="true" />
                    <span className={cx('scheduler-resource-row-ui-title min-w-0 truncate')}>{row.title ?? row.resource?.title}</span>
                </>
            )}
        </span>
    );
});
