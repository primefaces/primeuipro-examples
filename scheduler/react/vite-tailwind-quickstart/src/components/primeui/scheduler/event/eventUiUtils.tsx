import { isSchedulerAutoTextColor, type SchedulerEventContextValue } from '@primeui/react-scheduler';
import type { CSSProperties, HTMLAttributes } from 'react';

export type DivProps = Omit<HTMLAttributes<HTMLDivElement>, 'resource' | 'title'>;
export type StyleVars = CSSProperties & Record<string, string | number | undefined>;
export type EventUiProps = Partial<SchedulerEventContextValue> & DivProps;

export function eventAccent(eventUi: Partial<SchedulerEventContextValue>): string {
    return eventUi.accentColor ?? eventUi.event?.color ?? eventUi.event?.borderColor ?? 'var(--p-primary-color)';
}

export function eventTextColor(eventUi: Partial<SchedulerEventContextValue>): string {
    return isSchedulerAutoTextColor(eventUi.event) ? 'var(--p-text-color)' : (eventUi.event?.textColor ?? 'var(--p-text-color)');
}

export function eventTimeTextColor(eventUi: Partial<SchedulerEventContextValue>): string {
    return isSchedulerAutoTextColor(eventUi.event) ? 'var(--p-text-muted-color)' : (eventUi.event?.textColor ?? 'var(--p-text-muted-color)');
}

export function splitEventUiProps(props: EventUiProps) {
    const {
        surface,
        event,
        title,
        formattedTime,
        timeText,
        accentColor,
        variant,
        view,
        density,
        availableHeight,
        availableWidth,
        contentOffset,
        contentMaxWidth,
        position,
        left,
        width,
        isSelected,
        isDragging,
        isResizing,
        isEditing,
        isDropValid,
        isMultiDrag,
        selectedCount,
        ...attrs
    } = props;

    return {
        attrs,
        eventProps: {
            surface,
            event,
            title,
            formattedTime,
            timeText,
            accentColor,
            variant,
            view,
            density,
            availableHeight,
            availableWidth,
            contentOffset,
            contentMaxWidth,
            position,
            left,
            width,
            isSelected,
            isDragging,
            isResizing,
            isEditing,
            isDropValid,
            isMultiDrag,
            selectedCount
        }
    };
}

/** Shared Tailwind surface recipe used by the current Vue and Angular parts. */
export function eventSurfaceStyle(eventUi: Partial<SchedulerEventContextValue>, inline = false): CSSProperties {
    const accent = eventAccent(eventUi);

    return {
        color: isSchedulerAutoTextColor(eventUi.event) ? undefined : eventUi.event?.textColor,
        ...(inline
            ? {}
            : {
                  background: `light-dark(color-mix(in srgb, ${accent} 10%, var(--p-content-background)), color-mix(in srgb, ${accent} 24%, var(--p-content-background)))`,
                  borderColor: `light-dark(color-mix(in srgb, ${accent} 28%, var(--p-content-border-color)), color-mix(in srgb, ${accent} 42%, var(--p-content-border-color)))`
              })
    };
}
