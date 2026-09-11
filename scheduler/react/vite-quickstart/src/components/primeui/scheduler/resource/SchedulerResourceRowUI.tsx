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
            className={cx('scheduler-resource-row-ui', row.hasChildren && 'scheduler-resource-row-ui-parent', row.isAggregated && 'scheduler-resource-row-ui-aggregate', row.isConstrained && 'scheduler-resource-row-ui-constrained', className)}
            style={{ ...markerStyle, ...style }}
        >
            {children ?? (
                <>
                    <span className="scheduler-resource-row-ui-marker" aria-hidden="true" />
                    <span className="scheduler-resource-row-ui-title">{row.title ?? row.resource?.title}</span>
                </>
            )}
        </span>
    );
});
