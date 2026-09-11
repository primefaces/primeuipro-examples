'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import type { SchedulerEventContextSurface } from '@primeui/react-scheduler';
import { cx } from '../utils/classes';
import { eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerSurfaceEventUI = memo(function SchedulerSurfaceEventUI(
    props: EventUiProps & {
        surface?: SchedulerEventContextSurface;
        rootClass: string;
        modifierClass?: string;
        accentVar: string;
        colorVar: string;
        timeColorVar: string;
        markerClass: string;
        contentClass: string;
        titleClass: string;
        timeClass?: string;
        requireTimelineTimeWidth?: boolean;
    }
) {
    const { className, style, children, surface, rootClass, modifierClass, accentVar, colorVar, timeColorVar, markerClass, contentClass, titleClass, timeClass, requireTimelineTimeWidth, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps, surface);
    const title = eventUi.title ?? eventUi.event?.title ?? '';
    const timeText = eventUi.timeText ?? eventUi.formattedTime;
    const hasEnoughWidthForTime = !requireTimelineTimeWidth || eventUi.availableWidth == null || eventUi.availableWidth >= 140;
    const showTime = Boolean(timeText && !eventUi.event?.allDay && eventUi.density !== 'minimal' && timeClass && hasEnoughWidthForTime);
    const stateClass = modifierClass ?? rootClass;
    const rootStyle: StyleVars = {
        [accentVar]: eventAccent(eventUi),
        [colorVar]: eventTextColor(eventUi),
        [timeColorVar]: eventTimeTextColor(eventUi),
        ...style
    };

    return (
        <div
            {...attrs}
            className={cx(
                rootClass,
                eventUi.density && `${stateClass}--density-${eventUi.density}`,
                eventUi.isSelected && `${stateClass}-selected`,
                eventUi.isDragging && `${stateClass}-dragging`,
                eventUi.isResizing && `${stateClass}-resizing`,
                eventUi.isDropValid === false && `${stateClass}-invalid-drop`,
                eventUi.isMultiDrag && `${stateClass}-multi-drag`,
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    <span className={markerClass} aria-hidden="true" />
                    <span className={contentClass}>
                        <span className={titleClass}>{title}</span>
                        {showTime && <span className={timeClass}>{timeText}</span>}
                    </span>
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
