'use client';

import React, { memo } from 'react';
import { Trash } from '@primeicons/react/trash';
import { Pencil } from '@primeicons/react/pencil';
import { Calendar } from '@primeicons/react/calendar';
import { ExternalLink } from '@primeicons/react/external-link';
import { useSchedulerContextMenuContext, type SchedulerContextMenuContextValue, type SchedulerContextMenuItem } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps } from '../resource/resourceUiUtils';

const defaultMenuIcons = { 'pi pi-pencil': Pencil, 'pi pi-trash': Trash, 'pi pi-calendar': Calendar, 'pi pi-external-link': ExternalLink };

export const SchedulerContextMenuUI = memo(function SchedulerContextMenuUI(props: Partial<SchedulerContextMenuContextValue> & DivProps) {
    const context = useSchedulerContextMenuContext({ optional: true });
    const { className, style, children, type, date, event, resource, position, state, items, close, ...attrs } = props;
    const menu = mergeDefined<SchedulerContextMenuContextValue>(context ?? {}, { type, date, event, resource, position, state, items, close });

    const currentEvent = menu.event ?? menu.state?.event;
    const currentDate = menu.date ?? menu.state?.date;
    const title = currentEvent?.title ?? (currentDate ? currentDate.toLocaleDateString() : 'Actions');
    const subtitle = currentEvent ? 'Event' : currentDate ? 'Date' : (menu.type ?? menu.state?.type ?? 'Scheduler');

    const activate = (item: SchedulerContextMenuItem) => {
        if (item.disabled || item.separator) return;

        (item.action ?? item.command)?.();
        menu.close?.();
    };

    return (
        <div
            aria-label={`${subtitle}: ${title}`}
            {...attrs}
            className={cx(
                'scheduler-overlay-ui-context-menu w-max min-w-[8.75rem] max-w-56 overflow-hidden rounded-lg border border-surface-200 bg-white text-surface-950 shadow-xl shadow-surface-900/10 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0 dark:shadow-black/40',
                className
            )}
            style={style}
        >
            {children ?? (
                <div className={cx('scheduler-overlay-ui-menu-list flex flex-col gap-0.5 p-1')}>
                    {(menu.items ?? []).map((item, index) => {
                        const Icon = item.icon ? defaultMenuIcons[item.icon as keyof typeof defaultMenuIcons] : undefined;
                        const key = item.key ?? item.id ?? `${item.label ?? 'separator'}-${index}`;

                        if (item.separator) {
                            return <span key={key} className={cx('scheduler-overlay-ui-menu-separator my-1 block h-px bg-surface-200 dark:bg-surface-700')} role="separator" />;
                        }

                        return (
                            <button
                                key={key}
                                className={cx(
                                    'scheduler-overlay-ui-menu-item box-border flex min-h-8 w-full min-w-0 items-center gap-2 rounded border border-transparent bg-transparent px-2 py-1.5 text-start text-[0.8125rem] font-semibold leading-5 text-surface-800 transition-colors hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent dark:text-surface-100 dark:hover:bg-surface-800 dark:hover:text-surface-0'
                                )}
                                type="button"
                                role="menuitem"
                                disabled={item.disabled}
                                onClick={() => activate(item)}
                                onKeyDown={(event: React.KeyboardEvent<HTMLButtonElement>) => {
                                    if (event.key !== 'Enter' && event.key !== ' ') return;

                                    event.preventDefault();
                                    activate(item);
                                }}
                            >
                                {Icon ? <Icon aria-hidden="true" className="h-[0.8125rem] w-[0.8125rem] shrink-0 text-surface-500 dark:text-surface-400" /> : item.icon ? <span className={item.icon} aria-hidden="true" /> : null}
                                <span className="min-w-0 truncate">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
});
