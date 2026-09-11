'use client';
import { Times as TimesIcon } from '@primeicons/react/times';

import React, { memo } from 'react';
import { Button } from '@primereact/ui/button';
import { useSchedulerMorePopoverContext, type SchedulerMorePopoverContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { EventOverlayProps } from './SchedulerOverlayUI';

export const SchedulerMorePopoverUI = memo(function SchedulerMorePopoverUI(props: EventOverlayProps<SchedulerMorePopoverContextValue>) {
    const context = useSchedulerMorePopoverContext({ optional: true });
    const { className, style, children, events, formattedDate, close, eventClick, onEventClick, date, ...attrs } = props;
    const overlay = mergeDefined<SchedulerMorePopoverContextValue>(context ?? {}, { events, formattedDate, close, eventClick, onEventClick, date });
    const items = overlay.events ?? [];
    const title = overlay.formattedDate || (overlay.date ? overlay.date.toLocaleDateString() : 'More events');
    const eventCountText = `${items.length} ${items.length === 1 ? 'event' : 'events'}`;
    const handleEventClick = overlay.eventClick ?? overlay.onEventClick;
    const hasInteractiveEvents = Boolean(handleEventClick);

    return (
        <article {...attrs} className={cx('scheduler-overlay-ui scheduler-overlay-ui-more-popover', className)} style={style}>
            <header className="scheduler-overlay-ui-header scheduler-overlay-ui-header-accent">
                <div className="scheduler-overlay-ui-heading">
                    <span className="scheduler-overlay-ui-title">{title}</span>
                    <span className="scheduler-overlay-ui-kicker" style={{ color: 'var(--p-text-color)' }}>
                        {eventCountText}
                    </span>
                </div>
                {overlay.close && (
                    <Button className="scheduler-overlay-ui-icon-button" type="button" variant="text" rounded iconOnly size="small" onClick={overlay.close} aria-label="Close">
                        <TimesIcon className="p-button-icon" aria-hidden="true" />
                    </Button>
                )}
            </header>
            {children ?? (
                <div className="scheduler-overlay-ui-list" role="list">
                    {items.map((event) => {
                        const dragProps = overlay.getEventDragProps?.(event) ?? {};
                        const { className: dragClassName, ...dragAttrs } = dragProps;
                        const itemClassName = cx('scheduler-overlay-ui-list-item', hasInteractiveEvents && 'scheduler-overlay-ui-list-item-interactive', overlay.canDragEvent?.(event) && 'scheduler-overlay-ui-list-item-draggable', dragClassName);

                        return hasInteractiveEvents ? (
                            <div key={event.id} role="listitem">
                                <Button
                                    {...dragAttrs}
                                    className={itemClassName}
                                    type="button"
                                    variant="text"
                                    onClick={(jsEvent: React.MouseEvent<HTMLButtonElement>) => {
                                        jsEvent.stopPropagation();
                                        handleEventClick?.(event, jsEvent.nativeEvent);
                                    }}
                                >
                                    <span key="dot" className="scheduler-overlay-ui-dot" style={{ backgroundColor: event.color ?? event.borderColor ?? 'var(--p-primary-color)' }} aria-hidden="true" />
                                    <span key="title" className="scheduler-overlay-ui-list-title">
                                        {event.title}
                                    </span>
                                </Button>
                            </div>
                        ) : (
                            <div key={event.id} className={itemClassName} role="listitem">
                                <span className="scheduler-overlay-ui-dot" style={{ backgroundColor: event.color ?? event.borderColor ?? 'var(--p-primary-color)' }} aria-hidden="true" />
                                <span className="scheduler-overlay-ui-list-title">{event.title}</span>
                            </div>
                        );
                    })}
                </div>
            )}
        </article>
    );
});
