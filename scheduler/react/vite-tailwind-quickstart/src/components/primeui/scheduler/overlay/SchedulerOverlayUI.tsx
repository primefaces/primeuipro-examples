'use client';
import { Calendar as CalendarIcon } from '@primeicons/react/calendar';
import { Clock as ClockIcon } from '@primeicons/react/clock';
import { Map as MapIcon } from '@primeicons/react/map';
import { MapMarker as MapMarkerIcon } from '@primeicons/react/map-marker';
import { Stopwatch as StopwatchIcon } from '@primeicons/react/stopwatch';
import { Times as TimesIcon } from '@primeicons/react/times';

import { memo } from 'react';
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
        <article
            {...attrs}
            className={cx('scheduler-overlay-ui min-w-70 overflow-hidden rounded-lg border border-surface-200 bg-white text-surface-950 shadow-xl dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0', className)}
            style={rootStyle}
        >
            <div className={cx('scheduler-overlay-ui-header flex items-start gap-3 px-4 py-3')}>
                <span className={cx('scheduler-overlay-ui-marker h-9 w-1 shrink-0 rounded-full bg-[var(--scheduler-overlay-ui-accent)]')} aria-hidden="true" />
                <span className={cx('scheduler-overlay-ui-heading min-w-0 flex-1')}>
                    <span className={cx('scheduler-overlay-ui-title block truncate text-sm font-bold')}>{title ?? event?.title}</span>
                    {view && <span className={cx('scheduler-overlay-ui-kicker block truncate text-xs text-surface-500 dark:text-surface-400')}>{view}</span>}
                    {!view && formattedTime && <span className={cx('scheduler-overlay-ui-kicker block truncate text-xs text-surface-500 dark:text-surface-400')}>{formattedTime}</span>}
                    {!view && formattedDate && <span className={cx('scheduler-overlay-ui-kicker block truncate text-xs text-surface-500 dark:text-surface-400')}>{formattedDate}</span>}
                </span>
                {close && (
                    <button
                        className={cx(
                            'scheduler-overlay-ui-icon-button inline-flex size-8 items-center justify-center rounded-md text-surface-500 hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-surface-800 dark:hover:text-surface-0'
                        )}
                        type="button"
                        onClick={close}
                        aria-label={closeLabel}
                    >
                        <TimesIcon className="size-4" aria-hidden="true" />
                    </button>
                )}
            </div>
            {children ??
                (hasMeta && (
                    <div className={cx('scheduler-overlay-ui-body flex max-h-64 flex-col gap-2 overflow-y-auto px-4 pb-4 text-sm text-surface-600 dark:text-surface-300')}>
                        {formattedTime && (
                            <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                <ClockIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                <span>{formattedTime}</span>
                            </div>
                        )}
                        {formattedDate && (
                            <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                <CalendarIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                <span>{formattedDate}</span>
                            </div>
                        )}
                        {formattedDuration && (
                            <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                <StopwatchIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                <span>{formattedDuration}</span>
                            </div>
                        )}
                        {resource && (
                            <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                <MapIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                <span>{resource.title}</span>
                            </div>
                        )}
                        {description && <p className={cx('scheduler-overlay-ui-description m-0 leading-relaxed')}>{description}</p>}
                        {location && (
                            <div className={cx('scheduler-overlay-ui-row flex gap-2')}>
                                <MapMarkerIcon className="mt-0.5 size-3 shrink-0 text-xs text-primary" aria-hidden="true" />
                                <span>{location}</span>
                            </div>
                        )}
                    </div>
                ))}
        </article>
    );
});
