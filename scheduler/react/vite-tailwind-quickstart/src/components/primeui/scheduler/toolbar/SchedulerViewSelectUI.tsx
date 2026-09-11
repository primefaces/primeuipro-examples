'use client';

import { memo, useEffect, useId, useRef, useState } from 'react';
import { Check as CheckIcon } from '@primeicons/react/check';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import type { SchedulerHeaderContextValue } from '@primeui/react-scheduler';
import { cx } from '../utils/classes';

type SchedulerViewType = SchedulerHeaderContextValue['view'];
type ViewOption = { label: string; value: SchedulerViewType; disabled?: boolean };

/** HTML listbox keeps focus on its combobox; active-descendant identifies keyboard focus. */
export const SchedulerViewSelectUI = memo(function SchedulerViewSelectUI({
    options,
    value,
    label,
    ariaLabel,
    onChange,
    disabled = false
}: {
    options: ViewOption[];
    value: SchedulerViewType;
    label?: string;
    ariaLabel?: string;
    onChange: (value: SchedulerViewType) => void;
    disabled?: boolean;
}) {
    const id = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const enabled = options.map((option, index) => (option.disabled ? -1 : index)).filter((index) => index >= 0);
    const isDisabled = disabled || enabled.length === 0;
    const expanded = open && !isDisabled;
    const selectedIndex = options.findIndex((option) => option.value === value && !option.disabled);

    const openList = () => {
        if (isDisabled) return;

        setActive(selectedIndex >= 0 ? selectedIndex : enabled[0]);
        setOpen(true);
    };

    const select = (index: number) => {
        const option = options[index];

        if (isDisabled || !option || option.disabled) return;

        onChange(option.value);
        setOpen(false);
        triggerRef.current?.focus();
    };

    useEffect(() => {
        if (!expanded) return;

        const doc = rootRef.current?.ownerDocument;

        const outside = (event: PointerEvent) => {
            if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
        };

        doc?.addEventListener('pointerdown', outside, true);

        return () => doc?.removeEventListener('pointerdown', outside, true);
    }, [expanded]);
    useEffect(() => {
        if (expanded) rootRef.current?.querySelector<HTMLElement>(`[data-option-index="${active}"]`)?.scrollIntoView?.({ block: 'nearest' });
    }, [active, expanded]);
    useEffect(() => {
        if (isDisabled) setOpen(false);

        if (!options[active] || options[active].disabled)
            setActive(
                Math.max(
                    0,
                    options.findIndex((option) => !option.disabled)
                )
            );
    }, [options, active, isDisabled]);

    return (
        <div
            ref={rootRef}
            className="relative w-full min-w-0"
            onClick={(event) => event.stopPropagation()}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <button
                ref={triggerRef}
                className={cx(
                    'scheduler-toolbar-ui-view-select flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border border-surface-300 bg-white px-3 py-2 text-start text-sm text-surface-900 shadow-sm transition hover:border-surface-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-0 dark:hover:border-surface-600'
                )}
                type="button"
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={expanded}
                aria-controls={expanded ? `${id}-listbox` : undefined}
                aria-activedescendant={expanded && options[active] ? `${id}-option-${active}` : undefined}
                aria-label={ariaLabel}
                disabled={isDisabled}
                onClick={() => (expanded ? setOpen(false) : openList())}
                onKeyDown={(event) => {
                    event.stopPropagation();
                    if (isDisabled) return;

                    switch (event.key) {
                        case 'ArrowDown': // falls through

                        case 'ArrowUp': {
                            event.preventDefault();

                            if (!expanded) openList();
                            else {
                                const position = enabled.indexOf(active);

                                setActive(enabled[(position + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length]);
                            }

                            break;
                        }

                        case 'Home':
                        case 'End':
                            event.preventDefault();
                            setOpen(true);
                            setActive(event.key === 'Home' ? enabled[0] : enabled[enabled.length - 1]);
                            break;
                        case 'Enter':
                        case ' ':
                            event.preventDefault();
                            if (expanded) select(active);
                            else openList();

                            break;
                        case 'Escape':
                            if (expanded) {
                                event.preventDefault();
                                setOpen(false);
                            }

                            break;
                        case 'Tab':
                            setOpen(false);
                            break;
                    }
                }}
            >
                <span className="min-w-0 flex-1 truncate">{label ?? options.find((option) => option.value === value)?.label ?? value}</span>
                <ChevronDownIcon className={cx('size-3 shrink-0 text-xs text-surface-500 transition-transform dark:text-surface-400', expanded && 'rotate-180')} aria-hidden="true" />
            </button>
            {expanded && (
                <div
                    id={`${id}-listbox`}
                    className={cx(
                        'scheduler-toolbar-ui-view-list absolute end-0 z-50 mt-1 max-h-64 w-full min-w-52 overflow-y-auto rounded-md border border-surface-200 bg-white p-1 shadow-lg shadow-surface-900/10 ring-1 ring-black/5 dark:border-surface-700 dark:bg-surface-900 dark:shadow-black/40 dark:ring-white/10'
                    )}
                    role="listbox"
                    aria-label={ariaLabel}
                >
                    {options.map((option, index) => (
                        <button
                            key={option.value}
                            id={`${id}-option-${index}`}
                            data-option-index={index}
                            type="button"
                            role="option"
                            tabIndex={-1}
                            aria-selected={option.value === value}
                            disabled={option.disabled}
                            className={cx(
                                'scheduler-toolbar-ui-view-option flex min-h-8 w-full min-w-0 items-center justify-between gap-2 rounded px-2.5 py-1.5 text-start text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50',
                                option.value === value ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-200' : 'text-surface-700 dark:text-surface-100',
                                index === active && option.value !== value && 'bg-surface-100 dark:bg-surface-800'
                            )}
                            onMouseEnter={() => {
                                if (!option.disabled) setActive(index);
                            }}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => select(index)}
                        >
                            <span className="min-w-0 truncate">{option.label}</span>
                            {option.value === value && <CheckIcon className="size-3 shrink-0 text-xs" aria-hidden="true" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});
