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
        <span {...attrs} className={cx('scheduler-resource-header-ui inline-flex w-full min-w-0 items-center justify-center text-center text-sm font-bold text-surface-800 dark:text-surface-100', className)} style={style}>
            {children ?? <span className={cx('scheduler-resource-header-ui-title truncate')}>{header.content ?? header.title}</span>}
        </span>
    );
});
