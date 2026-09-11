'use client';
import { MapMarker as MapMarkerIcon } from '@primeicons/react/map-marker';
import { Pencil as PencilIcon } from '@primeicons/react/pencil';
import { Trash as TrashIcon } from '@primeicons/react/trash';

import { memo } from 'react';
import { Button } from '@primereact/ui/button';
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
                        <div className="scheduler-overlay-ui-body">
                            {description && <p className="scheduler-overlay-ui-description">{description}</p>}
                            {location && (
                                <div className="scheduler-overlay-ui-row">
                                    <MapMarkerIcon aria-hidden="true" />
                                    <span>{location}</span>
                                </div>
                            )}
                        </div>
                    )}
                    {overlay.showFooter && (
                        <div className="scheduler-overlay-ui-footer">
                            {showUnavailable ? (
                                <span className="scheduler-overlay-ui-muted">{actionsUnavailableLabel}</span>
                            ) : (
                                <div className="scheduler-overlay-ui-actions">
                                    {overlay.canEdit && (
                                        <Button size="small" type="button" onClick={onEdit} aria-label={editLabel}>
                                            <PencilIcon aria-hidden="true" />
                                            {editLabel}
                                        </Button>
                                    )}
                                    {overlay.canDelete && (
                                        <Button severity="danger" size="small" type="button" variant="outlined" onClick={onDelete} aria-label={deleteLabel}>
                                            <TrashIcon aria-hidden="true" />
                                            {deleteLabel}
                                        </Button>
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
