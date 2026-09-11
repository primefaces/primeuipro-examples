'use client';

import { memo } from 'react';
import { useSchedulerResourceAggregateBadgeContext, type SchedulerResourceAggregateBadgeContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from './resourceUiUtils';

export const SchedulerResourceAggregateBadgeUI = memo(function SchedulerResourceAggregateBadgeUI(props: Partial<SchedulerResourceAggregateBadgeContextValue> & DivProps) {
    const context = useSchedulerResourceAggregateBadgeContext({ optional: true });
    const { className, style, children, resource, count, hasConflict, capacityFull, capacityNear, capacityStatus, events, ...attrs } = props;
    const badge = mergeDefined<SchedulerResourceAggregateBadgeContextValue>(context ?? {}, { resource, count, hasConflict, capacityFull, capacityNear, capacityStatus, events });

    return (
        <span
            {...attrs}
            className={cx(
                'scheduler-resource-aggregate-badge-ui inline-flex min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 py-0.5 text-xs font-bold text-primary',
                badge.hasConflict && 'scheduler-resource-aggregate-badge-ui-conflict bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
                badge.capacityFull && 'scheduler-resource-aggregate-badge-ui-capacity-full bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
                badge.capacityNear && 'scheduler-resource-aggregate-badge-ui-capacity-near bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
                className
            )}
            style={style}
        >
            {children ?? badge.count}
        </span>
    );
});
