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
