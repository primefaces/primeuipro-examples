'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import { cx } from '../utils/classes';
import { eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerMonthEventUI = memo(function SchedulerMonthEventUI(props: EventUiProps) {
    const { className, style, children, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps, 'month');
    const position = eventUi.position as { isContinuationStart?: boolean; isContinuationEnd?: boolean } | undefined;
    const isInline = !position && !eventUi.event?.allDay;
    const isContinuationOnly = !isInline && position?.isContinuationStart === true;
    const timeText = eventUi.timeText ?? eventUi.formattedTime;
    const showTime = Boolean(isInline && timeText && eventUi.density !== 'minimal');
    const stateClass = 'scheduler-month-event-ui';
    const rootStyle: StyleVars = {
        '--scheduler-month-event-ui-accent': eventAccent(eventUi),
        '--scheduler-month-event-ui-color': eventTextColor(eventUi),
        '--scheduler-month-event-ui-time-color': eventTimeTextColor(eventUi),
        ...style
    };

    return (
        <div
            {...attrs}
            className={cx(
                stateClass,
                isInline ? 'scheduler-month-event-ui--inline' : 'scheduler-month-event-ui--spanning',
                isContinuationOnly && 'scheduler-month-event-ui--continuation-only',
                eventUi.density && `${stateClass}--density-${eventUi.density}`,
                eventUi.isSelected && `${stateClass}-selected`,
                eventUi.isDragging && `${stateClass}-dragging`,
                eventUi.isDropValid === false && `${stateClass}-invalid-drop`,
                eventUi.isMultiDrag && `${stateClass}-multi-drag`,
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    {position?.isContinuationStart && !isContinuationOnly ? (
                        <span className="scheduler-month-event-ui-continuation" aria-hidden="true">
                            {'<'}
                        </span>
                    ) : null}
                    {isInline ? <span className="scheduler-month-event-ui-dot" aria-hidden="true" /> : <span className="scheduler-month-event-ui-marker" aria-hidden="true" />}
                    {isContinuationOnly ? (
                        <span className="scheduler-month-event-ui-content scheduler-month-event-ui-content--continuation">
                            <span className="scheduler-month-event-ui-continuation" aria-hidden="true">
                                ...
                            </span>
                            <span className="scheduler-month-event-ui-title">{eventUi.title ?? eventUi.event?.title}</span>
                        </span>
                    ) : (
                        <span className="scheduler-month-event-ui-content">
                            <span className="scheduler-month-event-ui-title">{eventUi.title ?? eventUi.event?.title}</span>
                            {showTime && <span className="scheduler-month-event-ui-time">{timeText}</span>}
                        </span>
                    )}
                    {position?.isContinuationEnd && !isContinuationOnly ? (
                        <span className="scheduler-month-event-ui-continuation" aria-hidden="true">
                            {'>'}
                        </span>
                    ) : null}
                    {eventUi.isMultiDrag && eventUi.selectedCount ? (
                        <span className={`${stateClass}-badge`} aria-hidden="true">
                            {eventUi.selectedCount}
                        </span>
                    ) : null}
                </>
            )}
        </div>
    );
});
