'use client';

import { memo } from 'react';
import { Badge } from '@primereact/ui/badge';
import { useSchedulerResourceAggregateBadgeContext, type SchedulerResourceAggregateBadgeContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from './resourceUiUtils';

export const SchedulerResourceAggregateBadgeUI = memo(function SchedulerResourceAggregateBadgeUI(props: Partial<SchedulerResourceAggregateBadgeContextValue> & DivProps) {
    const context = useSchedulerResourceAggregateBadgeContext({ optional: true });
    const { className, style, children, resource, count, hasConflict, capacityFull, capacityNear, capacityStatus, events, ...attrs } = props;
    const badge = mergeDefined<SchedulerResourceAggregateBadgeContextValue>(context ?? {}, { resource, count, hasConflict, capacityFull, capacityNear, capacityStatus, events });

    return (
        <Badge
            {...attrs}
            className={cx(
                'scheduler-resource-aggregate-badge-ui',
                badge.hasConflict && 'scheduler-resource-aggregate-badge-ui-conflict',
                badge.capacityFull && 'scheduler-resource-aggregate-badge-ui-capacity-full',
                badge.capacityNear && 'scheduler-resource-aggregate-badge-ui-capacity-near',
                className
            )}
            style={style}
        >
            {children ?? badge.count}
        </Badge>
    );
});
