'use client';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { ChevronLeft as ChevronLeftIcon } from '@primeicons/react/chevron-left';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';

import React, { memo, useCallback, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '@primereact/ui/button';
import { Select } from '@primereact/ui/select';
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
    const viewTriggerRef = React.useRef<HTMLButtonElement>(null);
    const restoreViewFocusRef = React.useRef(false);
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
        { title, view, viewOptions, prev, next, today, changeView, prevCallback, nextCallback, todayCallback, changeViewCallback, prevAriaLabel, nextAriaLabel, todayLabel, viewSelectorAriaLabel, dir }
    );
    const options = toolbar.viewOptions ?? [];
    const prevAction = toolbar.prevCallback ?? toolbar.prev;
    const nextAction = toolbar.nextCallback ?? toolbar.next;
    const todayAction = toolbar.todayCallback ?? toolbar.today;
    const viewAction = toolbar.changeViewCallback ?? toolbar.changeView;
    const goPrev = useCallback(() => prevAction?.(), [prevAction]);
    const goNext = useCallback(() => nextAction?.(), [nextAction]);
    const goToday = useCallback(() => todayAction?.(), [todayAction]);
    const onViewChange = useCallback(
        (event: { value: unknown }) => {
            restoreViewFocusRef.current = true;
            viewAction?.(event.value as SchedulerViewType);
        },
        [viewAction]
    );
    const viewLabel = toolbar.view ? (options.find((option) => option.value === toolbar.view)?.label ?? getToolbarViewLabel(toolbar.view, toolbar.text)) : undefined;

    React.useEffect(() => {
        if (!restoreViewFocusRef.current) return undefined;

        let focusFrame = 0;
        const renderFrame = window.requestAnimationFrame(() => {
            focusFrame = window.requestAnimationFrame(() => {
                viewTriggerRef.current?.focus();
                restoreViewFocusRef.current = false;
            });
        });

        return () => {
            window.cancelAnimationFrame(renderFrame);
            window.cancelAnimationFrame(focusFrame);
        };
    }, [toolbar.view]);

    return (
        <div {...attrs} className={cx('scheduler-toolbar-ui', className)} style={style} dir={toolbar.dir}>
            <div className="scheduler-toolbar-ui-layout">
                <div className="scheduler-toolbar-ui-nav" aria-label="Scheduler navigation">
                    <Button className="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-prev" type="button" variant="text" rounded iconOnly aria-label={toolbar.prevAriaLabel} onClick={goPrev}>
                        <ChevronLeftIcon aria-hidden="true" />
                    </Button>
                    <Button className="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-next" type="button" variant="text" rounded iconOnly aria-label={toolbar.nextAriaLabel} onClick={goNext}>
                        <ChevronRightIcon aria-hidden="true" />
                    </Button>
                    <Button className="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-today" type="button" variant="text" aria-label={toolbar.todayLabel} onClick={goToday}>
                        {toolbar.todayLabel}
                    </Button>
                </div>
                <div className="scheduler-toolbar-ui-title">{toolbar.title}</div>
                <div className="scheduler-toolbar-ui-actions">
                    {children ??
                        (options.length > 1 && toolbar.view ? (
                            <Select.Root className="scheduler-toolbar-ui-view-select" options={options} optionLabel="label" optionValue="value" value={toolbar.view} onValueChange={onViewChange}>
                                <Select.Trigger ref={viewTriggerRef} aria-label={toolbar.viewSelectorAriaLabel}>
                                    <Select.Value />
                                    <Select.Indicator>
                                        <ChevronDownIcon aria-hidden="true" />
                                    </Select.Indicator>
                                </Select.Trigger>
                                <Select.Portal>
                                    <Select.Positioner>
                                        <Select.Popup>
                                            <Select.List />
                                        </Select.Popup>
                                    </Select.Positioner>
                                </Select.Portal>
                            </Select.Root>
                        ) : options.length <= 1 && toolbar.view ? (
                            <span className="scheduler-toolbar-ui-view-label">{viewLabel}</span>
                        ) : null)}
                    {actions}
                </div>
            </div>
        </div>
    );
});
