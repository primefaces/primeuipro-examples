'use client';

import { memo } from 'react';
import { useSchedulerResourceHeaderContext, type SchedulerResourceHeaderContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from './resourceUiUtils';

export const SchedulerResourceHeaderUI = memo(function SchedulerResourceHeaderUI(props: Partial<SchedulerResourceHeaderContextValue> & DivProps) {
    const context = useSchedulerResourceHeaderContext({ optional: true });
    const { className, style, children, title, content, resources, resource, eventCount, filterQuery, setFilter, headerHeight, ...attrs } = props;
    const header = mergeDefined<SchedulerResourceHeaderContextValue>(context ?? {}, { title, content, resources, resource, eventCount, filterQuery, setFilter, headerHeight });

    return (
        <span {...attrs} className={cx('scheduler-resource-header-ui', className)} style={style}>
            {children ?? <span className="scheduler-resource-header-ui-title">{header.content ?? header.title}</span>}
        </span>
    );
});
