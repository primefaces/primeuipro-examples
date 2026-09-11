'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import { cx } from '../utils/classes';
import { eventSurfaceStyle, eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerAgendaEventUI = memo(function SchedulerAgendaEventUI(props: EventUiProps) {
    const { className, style, children, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps, 'agenda');
    const rootStyle: StyleVars = {
        '--scheduler-agenda-event-ui-accent': eventAccent(eventUi),
        '--scheduler-agenda-event-ui-color': eventTextColor(eventUi),
        '--scheduler-agenda-event-ui-time-color': eventTimeTextColor(eventUi),
        ...eventSurfaceStyle(eventUi),
        ...style
    };

    return (
        <div
            {...attrs}
            className={cx(
                'scheduler-agenda-event-ui [color-scheme:light] dark:[color-scheme:dark] flex min-w-0 items-center gap-2 rounded-md border px-3 py-2 text-sm shadow-sm',
                eventUi.isSelected && 'scheduler-agenda-event-ui-selected ring-2 ring-primary/40',
                eventUi.isDropValid === false && 'scheduler-agenda-event-ui-invalid-drop opacity-60',
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    <span className={cx('scheduler-agenda-event-ui-marker h-8 w-1 shrink-0 rounded-full bg-[var(--scheduler-agenda-event-ui-accent)]')} aria-hidden="true" />
                    <span className={cx('scheduler-agenda-event-ui-title min-w-0 flex-1 truncate font-semibold')}>{eventUi.title ?? eventUi.event?.title}</span>
                    {(eventUi.timeText ?? eventUi.formattedTime) && <span className={cx('scheduler-agenda-event-ui-time shrink-0 text-xs text-surface-500 dark:text-surface-400')}>{eventUi.timeText ?? eventUi.formattedTime}</span>}
                </>
            )}
        </div>
    );
});
