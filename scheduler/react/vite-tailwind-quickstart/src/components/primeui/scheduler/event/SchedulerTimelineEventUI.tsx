'use client';

import { resolveTimelineEventContentLayout } from './timelineEventContentLayout';

import { useEventUi } from './useEventUi';
import { memo, useEffect, useRef, useState, type CSSProperties } from 'react';
import { cx } from '../utils/classes';
import { eventSurfaceStyle, eventAccent, eventTextColor, eventTimeTextColor, splitEventUiProps, type EventUiProps, type StyleVars } from './eventUiUtils';

export const SchedulerTimelineEventUI = memo(function SchedulerTimelineEventUI(props: EventUiProps & { year?: boolean }) {
    const { year, className, style, children, ...rest } = props;
    const { attrs, eventProps } = splitEventUiProps(rest);
    const eventUi = useEventUi(eventProps);
    const isYear = Boolean(year || eventUi.surface === 'timeline-year' || eventUi.variant === 'timeline-year');
    const timeText = eventUi.timeText ?? eventUi.formattedTime;
    const hasEnoughWidthForTime = isYear || eventUi.availableWidth == null || eventUi.availableWidth >= 140;
    const showTime = Boolean(timeText && !eventUi.event?.allDay && eventUi.density !== 'minimal' && hasEnoughWidthForTime);
    const timeTextColor = isYear ? 'var(--p-text-color)' : eventTimeTextColor(eventUi);
    const contentRef = useRef<HTMLSpanElement | null>(null);
    const [contentNaturalWidth, setContentNaturalWidth] = useState(0);
    const contentStyle: CSSProperties = {};
    const rootStyle: StyleVars = {
        '--scheduler-timeline-event-ui-accent': eventAccent(eventUi),
        '--scheduler-timeline-event-ui-color': eventTextColor(eventUi),
        '--scheduler-timeline-event-ui-time-color': timeTextColor,
        ...eventSurfaceStyle(eventUi),
        ...style
    };

    const contentLayout = resolveTimelineEventContentLayout({
        availableWidth: eventUi.availableWidth,
        contentMaxWidth: eventUi.contentMaxWidth,
        contentNaturalWidth,
        contentOffset: eventUi.contentOffset,
        year: isYear
    });

    rootStyle['--p-scheduler-timeline-event-content-offset'] = `${contentLayout.offset}px`;
    rootStyle['--p-scheduler-timeline-event-content-max-offset'] = `${contentLayout.maxOffset}px`;

    useEffect(() => {
        const content = contentRef.current;

        if (!content) {
            setContentNaturalWidth(0);

            return undefined;
        }

        const measure = () => setContentNaturalWidth(measureTimelineEventContentWidth(content));

        measure();

        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }

        const observer = new ResizeObserver(measure);

        observer.observe(content);

        for (const child of Array.from(content.children)) {
            if (child instanceof HTMLElement) {
                observer.observe(child);
            }
        }

        return () => observer.disconnect();
    }, [eventUi.event?.title, eventUi.timeText, showTime, eventUi.availableWidth, eventUi.contentMaxWidth]);

    if (!isYear) {
        if (contentLayout.maxWidth != null) contentStyle.maxWidth = contentLayout.maxWidth;
    }

    return (
        <div
            {...attrs}
            className={cx(
                'scheduler-timeline-event-ui [color-scheme:light] dark:[color-scheme:dark] relative grid h-full min-h-0 min-w-0 items-start gap-1 overflow-clip border text-xs shadow-sm',
                eventUi.density === 'minimal' ? 'px-1' : 'px-1.5',
                eventUi.density === 'minimal' || isYear ? 'py-0.5' : 'py-1',
                isYear ? 'rounded-sm' : 'rounded-md',
                eventUi.density === 'minimal' ? 'grid-cols-1' : 'grid-cols-[2px_minmax(0,1fr)]',
                isYear && 'scheduler-timeline-event-ui--year',
                eventUi.density && `scheduler-timeline-event-ui--density-${eventUi.density}`,
                eventUi.isSelected && 'scheduler-timeline-event-ui-selected ring-2 ring-primary/40',
                eventUi.isDragging && 'scheduler-timeline-event-ui-dragging opacity-80',
                eventUi.isResizing && 'scheduler-timeline-event-ui-resizing ring-2 ring-amber-400/60',
                eventUi.isDropValid === false && 'scheduler-timeline-event-ui-invalid-drop opacity-60',
                eventUi.isMultiDrag && 'scheduler-timeline-event-ui-multi-drag shadow-md',
                className
            )}
            style={rootStyle}
            data-content-direction={contentLayout.offset < 0 ? 'rtl' : 'ltr'}
            data-scroll-motion="native-sticky"
        >
            {children ?? (
                <>
                    {eventUi.density !== 'minimal' && <span className={cx('scheduler-timeline-event-ui-marker h-full min-h-3 rounded-full bg-[var(--scheduler-timeline-event-ui-accent)]')} aria-hidden="true" />}
                    <span ref={contentRef} className={cx('scheduler-timeline-event-ui-content min-w-0 max-w-full overflow-hidden', !isYear && 'sticky start-2.5 w-max justify-self-start')} style={contentStyle}>
                        <span className={cx('scheduler-timeline-event-ui-title block truncate font-semibold leading-tight')}>{eventUi.title ?? eventUi.event?.title}</span>
                        {showTime && <span className={cx('scheduler-timeline-event-ui-time block truncate text-[0.68rem] leading-tight text-surface-500 dark:text-surface-400')}>{timeText}</span>}
                    </span>
                    {eventUi.isMultiDrag && eventUi.selectedCount ? (
                        <span className={cx('scheduler-timeline-event-ui-badge absolute end-1 top-1 rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast')} aria-hidden="true">
                            {eventUi.selectedCount}
                        </span>
                    ) : null}
                </>
            )}
        </div>
    );
});

function measureTimelineEventContentWidth(content: HTMLElement): number {
    const childWidths = Array.from(content.children)
        .map((child) => (child instanceof HTMLElement ? measureInlineContentWidth(child) : 0))
        .filter((width) => width > 0);

    return Math.ceil(childWidths.length ? Math.max(...childWidths) : content.scrollWidth);
}

function measureInlineContentWidth(element: HTMLElement): number {
    if (typeof document !== 'undefined' && typeof document.createRange === 'function') {
        const range = document.createRange();

        range.selectNodeContents(element);

        const width = typeof range.getBoundingClientRect === 'function' ? range.getBoundingClientRect().width : 0;

        range.detach?.();

        if (width > 0) return width;
    }

    return element.scrollWidth;
}
