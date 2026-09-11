'use client';

import { memo } from 'react';
import { useSchedulerEventPopoverContext, type SchedulerEventPopoverContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import { SchedulerOverlayUI, type EventOverlayProps } from './SchedulerOverlayUI';

export const SchedulerEventPopoverUI = memo(function SchedulerEventPopoverUI(props: EventOverlayProps<SchedulerEventPopoverContextValue>) {
    const context = useSchedulerEventPopoverContext({ optional: true });
    const { className, style, children, event, title, view, resource, formattedTime, formattedDate, formattedDuration, close, ...attrs } = props;
    const overlay = mergeDefined<SchedulerEventPopoverContextValue>(context ?? {}, { event, title, view, resource, formattedTime, formattedDate, formattedDuration, close });

    return (
        <SchedulerOverlayUI
            {...attrs}
            className={cx('scheduler-overlay-ui-popover', className)}
            style={style}
            event={overlay.event}
            title={overlay.title}
            view={overlay.view}
            resource={overlay.resource}
            formattedTime={overlay.formattedTime}
            formattedDate={overlay.formattedDate}
            formattedDuration={overlay.formattedDuration}
            close={overlay.close}
        >
            {children}
        </SchedulerOverlayUI>
    );
});
