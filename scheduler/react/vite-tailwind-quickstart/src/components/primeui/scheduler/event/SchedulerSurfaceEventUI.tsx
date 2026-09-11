'use client';

import { useEventUi } from './useEventUi';
import { memo } from 'react';
import type { SchedulerEventContextSurface } from '@primeui/react-scheduler';
import { cx } from '../utils/classes';
import { eventSurfaceStyle, eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerSurfaceEventUI = memo(function SchedulerSurfaceEventUI(
    props: EventUiProps & {
        surface?: SchedulerEventContextSurface;
        rootClass: string;
        rootStyles?: string;
        badgeClass?: string;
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
    const { className, style, children, surface, rootClass, rootStyles, badgeClass, modifierClass, accentVar, colorVar, timeColorVar, markerClass, contentClass, titleClass, timeClass, requireTimelineTimeWidth, ...rest } = props;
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
        ...eventSurfaceStyle(eventUi),
        ...style
    };

    return (
        <div
            {...attrs}
            className={cx(
                rootClass,
                rootStyles,
                surface === 'time-grid' && (eventUi.density === 'minimal' ? 'grid-cols-1' : 'grid-cols-[2px_minmax(0,1fr)]'),
                surface === 'time-grid' && (eventUi.density === 'minimal' ? 'px-1 py-0.5' : 'px-1.5 py-1'),
                eventUi.density && `${stateClass}--density-${eventUi.density}`,
                eventUi.isSelected && `${stateClass}-selected ring-2 ring-primary/40`,
                eventUi.isDragging && `${stateClass}-dragging opacity-80`,
                eventUi.isResizing && `${stateClass}-resizing ring-2 ring-amber-400/60`,
                eventUi.isDropValid === false && `${stateClass}-invalid-drop opacity-60`,
                eventUi.isMultiDrag && `${stateClass}-multi-drag shadow-md`,
                className
            )}
            style={rootStyle}
        >
            {children ?? (
                <>
                    {(surface !== 'time-grid' || eventUi.density !== 'minimal') && <span className={cx(markerClass)} aria-hidden="true" />}
                    <span className={cx(contentClass)}>
                        <span className={cx(titleClass)}>{title}</span>
                        {showTime && <span className={cx(timeClass)}>{timeText}</span>}
                    </span>
                    {eventUi.isMultiDrag && eventUi.selectedCount ? (
                        <span className={cx(`${stateClass}-badge`, badgeClass)} aria-hidden="true">
                            {eventUi.selectedCount}
                        </span>
                    ) : null}
                </>
            )}
        </div>
    );
});
