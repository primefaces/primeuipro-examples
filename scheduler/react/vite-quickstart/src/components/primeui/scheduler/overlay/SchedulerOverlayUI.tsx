'use client';
import { Calendar as CalendarIcon } from '@primeicons/react/calendar';
import { Clock as ClockIcon } from '@primeicons/react/clock';
import { Map as MapIcon } from '@primeicons/react/map';
import { MapMarker as MapMarkerIcon } from '@primeicons/react/map-marker';
import { Stopwatch as StopwatchIcon } from '@primeicons/react/stopwatch';
import { Times as TimesIcon } from '@primeicons/react/times';

import { memo } from 'react';
import { Button } from '@primereact/ui/button';
import { type SchedulerEventContextValue, type SchedulerEventPopoverContextValue } from '@primeui/react-scheduler';
import { cx } from '../utils/classes';
import type { DivProps, StyleVars } from '../resource/resourceUiUtils';

export type EventOverlayProps<T> = Partial<T> & DivProps;

export const SchedulerOverlayUI = memo(function SchedulerOverlayUI(
    props: DivProps & {
        event?: SchedulerEventContextValue['event'];
        title?: string;
        view?: string;
        resource?: SchedulerEventPopoverContextValue['resource'];
        formattedTime?: string;
        formattedDate?: string;
        formattedDuration?: string;
        close?: () => void;
        closeLabel?: string;
    }
) {
    const { className, style, children, event, title, view, resource, formattedTime, formattedDate, formattedDuration, close, closeLabel = 'Close', ...attrs } = props;
    const rootStyle: StyleVars = {
        '--scheduler-overlay-ui-accent': event?.color ?? event?.borderColor ?? 'var(--p-primary-color)',
        ...style
    };
    const description = String(event?.metadata?.description ?? '');
    const location = String(event?.metadata?.location ?? '');
    const hasMeta = Boolean(formattedTime || formattedDate || formattedDuration || resource || description || location);

    return (
        <article {...attrs} className={cx('scheduler-overlay-ui', className)} style={rootStyle}>
            <div className="scheduler-overlay-ui-header">
                <span className="scheduler-overlay-ui-marker" aria-hidden="true" />
                <span className="scheduler-overlay-ui-heading">
                    <span className="scheduler-overlay-ui-title">{title ?? event?.title}</span>
                    {view && <span className="scheduler-overlay-ui-kicker">{view}</span>}
                    {!view && formattedTime && <span className="scheduler-overlay-ui-kicker">{formattedTime}</span>}
                    {!view && formattedDate && <span className="scheduler-overlay-ui-kicker">{formattedDate}</span>}
                </span>
                {close && (
                    <Button className="scheduler-overlay-ui-icon-button" type="button" variant="text" rounded iconOnly size="small" onClick={close} aria-label={closeLabel}>
                        <TimesIcon className="p-button-icon" aria-hidden="true" />
                    </Button>
                )}
            </div>
            {children ??
                (hasMeta && (
                    <div className="scheduler-overlay-ui-body">
                        {formattedTime && (
                            <div className="scheduler-overlay-ui-row">
                                <ClockIcon aria-hidden="true" />
                                <span>{formattedTime}</span>
                            </div>
                        )}
                        {formattedDate && (
                            <div className="scheduler-overlay-ui-row">
                                <CalendarIcon aria-hidden="true" />
                                <span>{formattedDate}</span>
                            </div>
                        )}
                        {formattedDuration && (
                            <div className="scheduler-overlay-ui-row">
                                <StopwatchIcon aria-hidden="true" />
                                <span>{formattedDuration}</span>
                            </div>
                        )}
                        {resource && (
                            <div className="scheduler-overlay-ui-row">
                                <MapIcon aria-hidden="true" />
                                <span>{resource.title}</span>
                            </div>
                        )}
                        {description && <p className="scheduler-overlay-ui-description">{description}</p>}
                        {location && (
                            <div className="scheduler-overlay-ui-row">
                                <MapMarkerIcon aria-hidden="true" />
                                <span>{location}</span>
                            </div>
                        )}
                    </div>
                ))}
        </article>
    );
});
