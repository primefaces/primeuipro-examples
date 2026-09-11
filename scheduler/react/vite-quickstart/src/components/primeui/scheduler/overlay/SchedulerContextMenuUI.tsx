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
    const menuType = menu.type ?? menu.state?.type;
    const title = currentEvent?.title ?? (currentDate ? currentDate.toLocaleDateString() : 'Actions');
    const subtitle = currentEvent ? 'Event' : currentDate ? 'Date' : (menuType ?? 'Scheduler');

    const activate = (item: SchedulerContextMenuItem) => {
        if (item.disabled || item.separator) return;

        (item.action ?? item.command)?.();
        menu.close?.();
    };

    return (
        <div aria-label={`${subtitle}: ${title}`} {...attrs} className={cx('scheduler-overlay-ui scheduler-overlay-ui-context-menu', className)} style={style}>
            {children ?? (
                <div className="scheduler-overlay-ui-menu-list">
                    {(menu.items ?? []).map((item, index) => {
                        const Icon = item.icon ? defaultMenuIcons[item.icon as keyof typeof defaultMenuIcons] : undefined;
                        const key = item.key ?? item.id ?? `${item.label ?? 'separator'}-${index}`;

                        if (item.separator) {
                            return <span key={key} className="scheduler-overlay-ui-menu-separator" role="separator" />;
                        }

                        return (
                            <button
                                key={key}
                                className="scheduler-overlay-ui-menu-item"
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
                                {Icon ? <Icon aria-hidden="true" width={13} height={13} /> : item.icon ? <span className={item.icon} aria-hidden="true" /> : null}
                                <span className="scheduler-overlay-ui-menu-label">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
});
