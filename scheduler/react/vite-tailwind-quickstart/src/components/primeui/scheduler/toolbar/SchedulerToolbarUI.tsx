'use client';
import { ChevronLeft as ChevronLeftIcon } from '@primeicons/react/chevron-left';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';

import { memo, useCallback, type HTMLAttributes, type ReactNode } from 'react';
import { SchedulerViewSelectUI } from './SchedulerViewSelectUI';
import { useSchedulerHeaderContext, type SchedulerHeaderContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';

type DivProps = Omit<HTMLAttributes<HTMLDivElement>, 'resource' | 'title'>;

export type SchedulerToolbarUIProps = Partial<SchedulerHeaderContextValue> & DivProps & { actions?: ReactNode };

type SchedulerViewType = SchedulerHeaderContextValue['view'];

function getToolbarViewLabel(view: SchedulerViewType, text?: SchedulerHeaderContextValue['text']) {
    switch (view) {
        case 'month':
            return text?.month ?? 'Month';
        case 'week':
            return text?.week ?? 'Week';
        case 'day':
            return text?.day ?? 'Day';
        case 'year':
            return text?.year ?? 'Year';
        case 'agenda':
            return text?.agenda ?? 'Agenda';
        case 'timelineDay':
            return `${text?.timeline ?? 'Timeline'} ${text?.day ?? 'Day'}`;
        case 'timelineWeek':
            return `${text?.timeline ?? 'Timeline'} ${text?.week ?? 'Week'}`;
        case 'timelineMonth':
            return `${text?.timeline ?? 'Timeline'} ${text?.month ?? 'Month'}`;
        case 'timelineYear':
            return `${text?.timeline ?? 'Timeline'} ${text?.year ?? 'Year'}`;
        case 'resourceDay':
            return `${text?.resources ?? 'Resources'} ${text?.day ?? 'Day'}`;
        case 'resourceWeek':
            return `${text?.resources ?? 'Resources'} ${text?.week ?? 'Week'}`;
        case 'resourceMonth':
            return `${text?.resources ?? 'Resources'} ${text?.month ?? 'Month'}`;
        case 'resourceTimelineDay':
            return `${text?.resources ?? 'Resources'} ${text?.timeline ?? 'Timeline'} ${text?.day ?? 'Day'}`;
        case 'resourceTimelineWeek':
            return `${text?.resources ?? 'Resources'} ${text?.timeline ?? 'Timeline'} ${text?.week ?? 'Week'}`;
        case 'resourceTimelineMonth':
            return `${text?.resources ?? 'Resources'} ${text?.timeline ?? 'Timeline'} ${text?.month ?? 'Month'}`;
        case 'dateDay':
            return `${text?.dateView ?? 'Date'} ${text?.day ?? 'Day'}`;
        case 'dateWeek':
            return `${text?.dateView ?? 'Date'} ${text?.week ?? 'Week'}`;
        case 'dateMonth':
            return `${text?.dateView ?? 'Date'} ${text?.month ?? 'Month'}`;
        default:
            return view;
    }
}

export const SchedulerToolbarUI = memo(function SchedulerToolbarUI(props: SchedulerToolbarUIProps) {
    const context = useSchedulerHeaderContext({ optional: true });
    const {
        className,
        style,
        children,
        actions,
        title,
        view,
        viewOptions,
        prev,
        next,
        today,
        changeView,
        prevCallback,
        nextCallback,
        todayCallback,
        changeViewCallback,
        prevAriaLabel,
        nextAriaLabel,
        todayLabel,
        viewSelectorAriaLabel,
        dir,
        text,
        ...attrs
    } = props;
    const toolbar = mergeDefined<SchedulerHeaderContextValue>(
        {
            title: '',
            viewOptions: [],
            todayLabel: 'Today',
            prevAriaLabel: 'Previous',
            nextAriaLabel: 'Next',
            viewSelectorAriaLabel: 'Scheduler view',
            ...(context ?? {})
        },
        { title, view, viewOptions, prev, next, today, changeView, prevCallback, nextCallback, todayCallback, changeViewCallback, prevAriaLabel, nextAriaLabel, todayLabel, viewSelectorAriaLabel, dir, text }
    );
    const options = toolbar.viewOptions ?? [];
    const prevAction = toolbar.prevCallback ?? toolbar.prev;
    const nextAction = toolbar.nextCallback ?? toolbar.next;
    const todayAction = toolbar.todayCallback ?? toolbar.today;
    const viewAction = toolbar.changeViewCallback ?? toolbar.changeView;
    const goPrev = useCallback(() => prevAction?.(), [prevAction]);
    const goNext = useCallback(() => nextAction?.(), [nextAction]);
    const goToday = useCallback(() => todayAction?.(), [todayAction]);
    const onViewChange = useCallback((nextView: SchedulerViewType) => viewAction?.(nextView), [viewAction]);
    const viewLabel = toolbar.view ? (options.find((option) => option.value === toolbar.view)?.label ?? getToolbarViewLabel(toolbar.view, toolbar.text)) : undefined;

    return (
        <div
            {...attrs}
            className={cx('scheduler-toolbar-ui w-full min-w-0 border-b border-surface-200 bg-white px-4 py-3.5 text-surface-950 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0', className)}
            style={style}
            dir={toolbar.dir}
        >
            <div className={cx('scheduler-toolbar-ui-layout grid min-h-14 w-full min-w-0 grid-cols-[max-content_minmax(8rem,1fr)_minmax(10rem,18rem)] items-center gap-x-4 gap-y-3 max-[640px]:grid-cols-1')}>
                <div className={cx('scheduler-toolbar-ui-nav flex min-w-0 items-center justify-self-start gap-0.5 max-[640px]:w-full')} aria-label="Scheduler navigation">
                    <button
                        className={cx(
                            'scheduler-toolbar-ui-nav-button inline-flex h-8 items-center justify-center rounded-md border border-transparent text-sm font-semibold text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800 scheduler-toolbar-ui-prev w-8'
                        )}
                        type="button"
                        aria-label={toolbar.prevAriaLabel}
                        onClick={goPrev}
                    >
                        <ChevronLeftIcon className="size-5 text-xl font-normal" aria-hidden="true" />
                    </button>
                    <button
                        className={cx(
                            'scheduler-toolbar-ui-nav-button inline-flex h-8 items-center justify-center rounded-md border border-transparent text-sm font-semibold text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800 scheduler-toolbar-ui-next w-8'
                        )}
                        type="button"
                        aria-label={toolbar.nextAriaLabel}
                        onClick={goNext}
                    >
                        <ChevronRightIcon className="size-5 text-xl font-normal" aria-hidden="true" />
                    </button>
                    <button
                        className={cx(
                            'scheduler-toolbar-ui-nav-button inline-flex h-8 items-center justify-center rounded-md border border-transparent text-sm font-semibold text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800 scheduler-toolbar-ui-today px-3'
                        )}
                        type="button"
                        aria-label={toolbar.todayLabel}
                        onClick={goToday}
                    >
                        {toolbar.todayLabel}
                    </button>
                </div>
                <div className={cx('scheduler-toolbar-ui-title min-w-0 justify-self-center truncate text-center text-lg font-semibold leading-snug')}>{toolbar.title}</div>
                <div className={cx('scheduler-toolbar-ui-actions flex w-full min-w-0 items-center justify-end justify-self-end gap-2 max-[640px]:justify-start')}>
                    {children ??
                        (options.length > 1 && toolbar.view ? (
                            <SchedulerViewSelectUI options={options} value={toolbar.view} label={viewLabel} ariaLabel={toolbar.viewSelectorAriaLabel} onChange={onViewChange} disabled={!(toolbar.changeViewCallback ?? toolbar.changeView)} />
                        ) : options.length <= 1 && toolbar.view ? (
                            <span
                                className={cx(
                                    'scheduler-toolbar-ui-view-label inline-flex min-h-8 min-w-0 flex-1 items-center justify-end truncate px-1 text-end text-sm font-semibold text-surface-500 dark:text-surface-400 max-[640px]:justify-start max-[640px]:text-start'
                                )}
                            >
                                {viewLabel}
                            </span>
                        ) : null)}
                    {actions}
                </div>
            </div>
        </div>
    );
});
