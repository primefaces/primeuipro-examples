'use client';
import { MapMarker as MapMarkerIcon } from '@primeicons/react/map-marker';

import { memo } from 'react';
import { useSchedulerQuickInfoContext, type SchedulerQuickInfoContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import { SchedulerOverlayUI, type EventOverlayProps } from './SchedulerOverlayUI';

type SchedulerQuickInfoUIProps = EventOverlayProps<SchedulerQuickInfoContextValue> & {
    editLabel?: string;
    deleteLabel?: string;
    closeLabel?: string;
    actionsUnavailableLabel?: string;
};

export const SchedulerQuickInfoUI = memo(function SchedulerQuickInfoUI(props: SchedulerQuickInfoUIProps) {
    const context = useSchedulerQuickInfoContext({ optional: true });
    const {
        className,
        style,
        children,
        event,
        title,
        formattedTime,
        formattedDate,
        close,
        edit,
        delete: deleteAction,
        openEditor,
        deleteEvent,
        canEdit,
        canDelete,
        showFooter,
        editLabel = 'Edit',
        deleteLabel = 'Delete',
        closeLabel = 'Close',
        actionsUnavailableLabel = 'Actions unavailable',
        ...attrs
    } = props;
    const overlay = mergeDefined<SchedulerQuickInfoContextValue>(context ?? {}, { event, title, formattedTime, formattedDate, close, edit, delete: deleteAction, openEditor, deleteEvent, canEdit, canDelete, showFooter });
    const description = typeof overlay.event?.metadata?.description === 'string' ? overlay.event.metadata.description : '';
    const location = typeof overlay.event?.metadata?.location === 'string' ? overlay.event.metadata.location : '';
    const showUnavailable = Boolean(overlay.showFooter && !overlay.canEdit && !overlay.canDelete);
    const onEdit = overlay.openEditor ?? overlay.edit;
    const onDelete = overlay.deleteEvent ?? overlay.delete;

    return (
        <SchedulerOverlayUI
            {...attrs}
            className={cx('scheduler-overlay-ui-quick-info', className)}
            style={style}
            event={overlay.event}
            title={overlay.title}
            formattedTime={overlay.formattedTime}
            formattedDate={overlay.formattedDate}
            close={overlay.close}
            closeLabel={closeLabel}
        >
            {children ?? (
                <>
                    {(description || location) && (
                        <div className="space-y-2 px-4 pb-4 text-sm text-surface-600 dark:text-surface-300">
                            {description && <p className={cx('scheduler-overlay-ui-description m-0 leading-relaxed')}>{description}</p>}
                            {location && (
                                <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                    <MapMarkerIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                    <span>{location}</span>
                                </div>
                            )}
                        </div>
                    )}
                    {overlay.showFooter && (
                        <div className={cx('scheduler-overlay-ui-footer flex justify-end border-t border-surface-200 bg-surface-50 px-4 py-3 dark:border-surface-700 dark:bg-surface-950')}>
                            {showUnavailable ? (
                                <span className={cx('scheduler-overlay-ui-muted text-xs font-medium text-surface-500 dark:text-surface-400')}>{actionsUnavailableLabel}</span>
                            ) : (
                                <div className={cx('scheduler-overlay-ui-actions flex gap-2')}>
                                    {overlay.canEdit && (
                                        <button
                                            className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-contrast focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                                            type="button"
                                            onClick={onEdit}
                                            aria-label={editLabel}
                                        >
                                            {editLabel}
                                        </button>
                                    )}
                                    {overlay.canDelete && (
                                        <button
                                            className="rounded-md border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950"
                                            type="button"
                                            onClick={onDelete}
                                            aria-label={deleteLabel}
                                        >
                                            {deleteLabel}
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </SchedulerOverlayUI>
    );
});
