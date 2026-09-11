'use client';
import { Times as TimesIcon } from '@primeicons/react/times';

import React, { memo } from 'react';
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
        <article
            {...attrs}
            className={cx(
                'scheduler-overlay-ui min-w-70 overflow-hidden rounded-lg border border-surface-200 bg-white text-surface-950 shadow-xl dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0 scheduler-overlay-ui-more-popover',
                className
            )}
            style={style}
        >
            <header className={cx('scheduler-overlay-ui-header flex items-start gap-3 px-4 py-3 scheduler-overlay-ui-header-accent justify-between border-b border-primary/20 bg-primary/10')}>
                <div className="min-w-0">
                    <span className={cx('scheduler-overlay-ui-title block truncate text-sm font-bold')}>{title}</span>
                    <span className={cx('scheduler-overlay-ui-kicker block truncate text-xs text-surface-500 dark:text-surface-400', 'scheduler-overlay-ui-kicker-contrast')}>{eventCountText}</span>
                </div>
                {overlay.close && (
                    <button
                        className={cx(
                            'scheduler-overlay-ui-icon-button inline-flex size-8 items-center justify-center rounded-md text-surface-500 hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-surface-800 dark:hover:text-surface-0',
                            'hover:bg-white/70'
                        )}
                        type="button"
                        onClick={overlay.close}
                        aria-label="Close"
                    >
                        <TimesIcon className="size-4" aria-hidden="true" />
                    </button>
                )}
            </header>
            {children ?? (
                <div className={cx('scheduler-overlay-ui-list flex max-h-80 flex-col gap-1 overflow-y-auto p-2')} role="list">
                    {items.map((event) => {
                        const dragProps = overlay.getEventDragProps?.(event) ?? {};
                        const { className: dragClassName, ...dragAttrs } = dragProps;
                        const itemClassName = cx(
                            'scheduler-overlay-ui-list-item flex w-full min-w-0 items-center gap-2 rounded-md px-2.5 py-2 text-start text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary',
                            hasInteractiveEvents && 'scheduler-overlay-ui-list-item-interactive cursor-pointer transition hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-surface-800',
                            overlay.canDragEvent?.(event) && 'scheduler-overlay-ui-list-item-draggable cursor-grab active:cursor-grabbing',
                            dragClassName
                        );

                        return hasInteractiveEvents ? (
                            <div key={event.id} role="listitem">
                                <button
                                    {...dragAttrs}
                                    className={itemClassName}
                                    type="button"
                                    onClick={(jsEvent: React.MouseEvent<HTMLButtonElement>) => {
                                        jsEvent.stopPropagation();
                                        handleEventClick?.(event, jsEvent.nativeEvent);
                                    }}
                                >
                                    <span key="dot" className={cx('scheduler-overlay-ui-dot size-2.5 shrink-0 rounded-full')} style={{ backgroundColor: event.color ?? event.borderColor ?? 'var(--p-primary-color)' }} aria-hidden="true" />
                                    <span key="title" className={cx('scheduler-overlay-ui-list-title min-w-0 truncate font-semibold')}>
                                        {event.title}
                                    </span>
                                </button>
                            </div>
                        ) : (
                            <div key={event.id} className={itemClassName} role="listitem">
                                <span className={cx('scheduler-overlay-ui-dot size-2.5 shrink-0 rounded-full')} style={{ backgroundColor: event.color ?? event.borderColor ?? 'var(--p-primary-color)' }} aria-hidden="true" />
                                <span className={cx('scheduler-overlay-ui-list-title min-w-0 truncate font-semibold')}>{event.title}</span>
                            </div>
                        );
                    })}
                </div>
            )}
        </article>
    );
});
