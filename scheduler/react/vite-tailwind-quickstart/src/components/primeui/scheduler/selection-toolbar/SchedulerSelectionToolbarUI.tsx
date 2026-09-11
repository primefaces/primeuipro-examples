'use client';

import { memo } from 'react';
import { useSchedulerSelectionToolbarContext, type SchedulerSelectionToolbarContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

type SchedulerSelectionToolbarUIProps = Partial<SchedulerSelectionToolbarContextValue> &
    DivProps & {
        selectAllLabel?: string;
        invertSelectionLabel?: string;
    };

function getSelectionEventsText(events: SchedulerSelectionToolbarContextValue['selectedEvents'], totalEvents: number): string {
    const titles = events.map((event) => event.title).filter(Boolean);

    if (titles.length === 0) return totalEvents > 0 ? `${totalEvents} total events` : '';

    if (titles.length === 1) return titles[0];

    if (titles.length === 2) return `${titles[0]} and ${titles[1]}`;

    return `${titles[0]}, ${titles[1]} +${titles.length - 2} more`;
}

export const SchedulerSelectionToolbarUI = memo(function SchedulerSelectionToolbarUI(props: SchedulerSelectionToolbarUIProps) {
    const context = useSchedulerSelectionToolbarContext({ optional: true });
    const {
        className,
        style,
        children,
        selectedEventIds,
        selectedEvents,
        selectedCount,
        clearSelection,
        selectAll,
        invertSelection,
        totalEvents,
        selectionEnabled,
        selectionMode,
        selectionModeActive,
        selectedCountLabel,
        clearLabel,
        clear,
        deleteSelected,
        selectAllLabel = 'Select all',
        invertSelectionLabel = 'Invert',
        ...attrs
    } = props;
    const toolbar = mergeDefined<SchedulerSelectionToolbarContextValue>(context ?? {}, {
        selectedEventIds,
        selectedEvents,
        selectedCount,
        clearSelection,
        selectAll,
        invertSelection,
        totalEvents,
        selectionEnabled,
        selectionMode,
        selectionModeActive,
        selectedCountLabel,
        clearLabel,
        clear,
        deleteSelected
    });
    const ids = toolbar.selectedEventIds ?? [];
    const events = toolbar.selectedEvents ?? [];
    const count = toolbar.selectedCount ?? ids.length;
    const hasSelection = count > 0;
    const countLabel = toolbar.selectedCountLabel ?? `${count} selected`;
    const eventsText = getSelectionEventsText(events, toolbar.totalEvents ?? 0);
    const onClear = toolbar.clearSelection ?? toolbar.clear;

    if (!hasSelection) return null;

    return (
        <div
            {...attrs}
            className={cx('scheduler-selection-toolbar-ui flex min-w-0 items-center justify-between gap-3 rounded-md border border-primary/25 bg-primary/10 px-3 py-2 text-sm', className)}
            style={style}
            data-slot="scheduler-selection-toolbar-ui"
            data-selection-mode={toolbar.selectionMode}
            data-selection-active={toolbar.selectionModeActive ? '' : undefined}
        >
            {children ?? (
                <>
                    <div className={cx('scheduler-selection-toolbar-ui-summary min-w-0')}>
                        <span className={cx('scheduler-selection-toolbar-ui-count block truncate font-bold text-surface-900 dark:text-surface-0')}>{countLabel}</span>
                        {eventsText && <span className={cx('scheduler-selection-toolbar-ui-events block truncate text-xs text-surface-600 dark:text-surface-300')}>{eventsText}</span>}
                    </div>
                    <div className={cx('scheduler-selection-toolbar-ui-actions flex shrink-0 flex-wrap justify-end gap-1.5')}>
                        {toolbar.selectAll && (
                            <button
                                className={cx('scheduler-selection-toolbar-ui-select-all rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary')}
                                type="button"
                                onClick={toolbar.selectAll}
                            >
                                {selectAllLabel}
                            </button>
                        )}
                        {toolbar.invertSelection && (
                            <button
                                className={cx('scheduler-selection-toolbar-ui-invert rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary')}
                                type="button"
                                onClick={toolbar.invertSelection}
                            >
                                {invertSelectionLabel}
                            </button>
                        )}
                        {onClear && (
                            <button
                                className={cx(
                                    'scheduler-selection-toolbar-ui-clear rounded-md border border-surface-300 bg-white px-2 py-1 text-xs font-semibold text-surface-700 hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800'
                                )}
                                type="button"
                                onClick={onClear}
                            >
                                {toolbar.clearLabel ?? 'Clear'}
                            </button>
                        )}
                        {toolbar.deleteSelected && (
                            <button
                                className="rounded-md border border-red-300 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950"
                                type="button"
                                onClick={toolbar.deleteSelected}
                            >
                                Delete
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
});
