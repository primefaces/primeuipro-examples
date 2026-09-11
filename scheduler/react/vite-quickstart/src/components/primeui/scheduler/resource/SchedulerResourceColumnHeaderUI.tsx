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
            className={cx('scheduler-resource-column-header-ui', header.isLeaf === false && 'scheduler-resource-column-header-ui-parent', header.isConstrained && 'scheduler-resource-column-header-ui-constrained', className)}
            style={rootStyle}
        >
            {children ?? (
                <>
                    <span className="scheduler-resource-column-header-ui-marker" aria-hidden="true" />
                    <span className="scheduler-resource-column-header-ui-body">
                        <span className="scheduler-resource-column-header-ui-title">{header.title ?? header.resource?.title}</span>
                        {showMeta && (
                            <span className="scheduler-resource-column-header-ui-meta">
                                {eventCountLabel && <span className="scheduler-resource-column-header-ui-meta-item">{eventCountLabel}</span>}
                                {header.capacityLabel && <span className="scheduler-resource-column-header-ui-meta-item">{header.capacityLabel}</span>}
                            </span>
                        )}
                    </span>
                </>
            )}
        </span>
    );
});
