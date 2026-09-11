'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import { cx } from '../utils/classes';
import { eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerAgendaEventUI = memo(function SchedulerAgendaEventUI(props: EventUiProps) {
    const { className, style, children, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps, 'agenda');
    const rootStyle: StyleVars = {
        '--scheduler-agenda-event-ui-accent': eventAccent(eventUi),
        '--scheduler-agenda-event-ui-color': eventTextColor(eventUi),
        '--scheduler-agenda-event-ui-time-color': eventTimeTextColor(eventUi),
        ...style
    };

    return (
        <div {...attrs} className={cx('scheduler-agenda-event-ui', eventUi.isSelected && 'scheduler-agenda-event-ui-selected', eventUi.isDropValid === false && 'scheduler-agenda-event-ui-invalid-drop', className)} style={rootStyle}>
            {children ?? (
                <>
                    <span className="scheduler-agenda-event-ui-marker" aria-hidden="true" />
                    <span className="scheduler-agenda-event-ui-title">{eventUi.title ?? eventUi.event?.title}</span>
                    {(eventUi.timeText ?? eventUi.formattedTime) && <span className="scheduler-agenda-event-ui-time">{eventUi.timeText ?? eventUi.formattedTime}</span>}
                </>
            )}
        </div>
    );
});
