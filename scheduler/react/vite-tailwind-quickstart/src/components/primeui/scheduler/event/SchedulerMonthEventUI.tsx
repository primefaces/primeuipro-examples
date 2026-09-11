'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import { cx } from '../utils/classes';
import { eventSurfaceStyle, eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerMonthEventUI = memo(function SchedulerMonthEventUI(props: EventUiProps) {
    const { className, style, children, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps, 'month');
    const position = eventUi.position as { isContinuationStart?: boolean; isContinuationEnd?: boolean } | undefined;
    const isInline = !position && !eventUi.event?.allDay;
    const isContinuationOnly = !isInline && position?.isContinuationStart === true;
    const timeText = eventUi.timeText ?? eventUi.formattedTime;
    const showTime = Boolean(isInline && timeText && eventUi.density !== 'minimal');
    const rootStyle: StyleVars = {
        '--scheduler-month-event-ui-accent': eventAccent(eventUi),
        '--scheduler-month-event-ui-color': eventTextColor(eventUi),
        '--scheduler-month-event-ui-time-color': eventTimeTextColor(eventUi),
        ...eventSurfaceStyle(eventUi, isInline),
        ...style
    };

    return (
        <div
            {...attrs}
            className={cx(
                'scheduler-month-event-ui [color-scheme:light] dark:[color-scheme:dark] flex h-full min-w-0 items-center gap-1 overflow-hidden rounded px-1.5 text-xs text-surface-700 dark:text-surface-200',
                isInline ? 'scheduler-month-event-ui--inline bg-transparent' : 'scheduler-month-event-ui--spanning border shadow-sm',
                isContinuationOnly && 'scheduler-month-event-ui--continuation-only',
                eventUi.density && `scheduler-month-event-ui--density-${eventUi.density}`,
                eventUi.isSelected && 'scheduler-month-event-ui-selected ring-2 ring-primary/40',
                eventUi.isDragging && 'scheduler-month-event-ui-dragging opacity-80',
                eventUi.isDropValid === false && 'scheduler-month-event-ui-invalid-drop opacity-60',
                eventUi.isMultiDrag && 'scheduler-month-event-ui-multi-drag shadow-md',
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    {position?.isContinuationStart && !isContinuationOnly ? (
                        <span className={cx('scheduler-month-event-ui-continuation shrink-0 text-surface-400')} aria-hidden="true">
                            {'<'}
                        </span>
                    ) : null}
                    {isInline ? (
                        <span className={cx('scheduler-month-event-ui-dot size-2 shrink-0 rounded-full bg-[var(--scheduler-month-event-ui-accent)]')} aria-hidden="true" />
                    ) : (
                        <span className={cx('scheduler-month-event-ui-marker h-full min-h-3 w-0.5 shrink-0 rounded-full bg-[var(--scheduler-month-event-ui-accent)]')} aria-hidden="true" />
                    )}
                    {isContinuationOnly ? (
                        <span className="min-w-0 truncate">
                            <span aria-hidden="true">...</span> {eventUi.title ?? eventUi.event?.title}
                        </span>
                    ) : (
                        <span className={cx('scheduler-month-event-ui-content contents')}>
                            <span className={cx('scheduler-month-event-ui-title min-w-0 truncate font-semibold')}>{eventUi.title ?? eventUi.event?.title}</span>
                            {showTime && <span className={cx('scheduler-month-event-ui-time shrink-0 truncate text-[0.65rem] text-surface-500 dark:text-surface-400')}>{timeText}</span>}
                        </span>
                    )}
                    {position?.isContinuationEnd && !isContinuationOnly ? (
                        <span className={cx('scheduler-month-event-ui-continuation shrink-0 text-surface-400')} aria-hidden="true">
                            {'>'}
                        </span>
                    ) : null}
                    {eventUi.isMultiDrag && eventUi.selectedCount ? (
                        <span className={cx('scheduler-month-event-ui-badge ms-auto rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast')} aria-hidden="true">
                            {eventUi.selectedCount}
                        </span>
                    ) : null}
                </>
            )}
        </div>
    );
});
