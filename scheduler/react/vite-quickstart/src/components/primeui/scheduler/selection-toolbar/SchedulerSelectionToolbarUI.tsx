'use client';

import { memo } from 'react';
import { Button } from '@primereact/ui/button';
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
            className={cx('scheduler-selection-toolbar-ui', className)}
            style={style}
            data-slot="scheduler-selection-toolbar-ui"
            data-selection-mode={toolbar.selectionMode}
            data-selection-active={toolbar.selectionModeActive ? '' : undefined}
        >
            {children ?? (
                <>
                    <div className="scheduler-selection-toolbar-ui-summary">
                        <span className="scheduler-selection-toolbar-ui-count">{countLabel}</span>
                        {eventsText && <span className="scheduler-selection-toolbar-ui-events">{eventsText}</span>}
                    </div>
                    <div className="scheduler-selection-toolbar-ui-actions">
                        {toolbar.selectAll && (
                            <Button className="scheduler-selection-toolbar-ui-select-all" size="small" type="button" variant="text" onClick={toolbar.selectAll}>
                                {selectAllLabel}
                            </Button>
                        )}
                        {toolbar.invertSelection && (
                            <Button className="scheduler-selection-toolbar-ui-invert" size="small" type="button" variant="text" onClick={toolbar.invertSelection}>
                                {invertSelectionLabel}
                            </Button>
                        )}
                        {onClear && (
                            <Button className="scheduler-selection-toolbar-ui-clear" severity="secondary" size="small" type="button" variant="outlined" onClick={onClear}>
                                {toolbar.clearLabel ?? 'Clear'}
                            </Button>
                        )}
                        {toolbar.deleteSelected && (
                            <Button severity="danger" size="small" type="button" variant="outlined" onClick={toolbar.deleteSelected}>
                                Delete
                            </Button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
});
