import { Check as CheckIcon } from '@primeicons/react/check';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { Heading4 as Heading4Icon } from '@primeicons/react/heading-4';
import { Heading5 as Heading5Icon } from '@primeicons/react/heading-5';
import { Heading6 as Heading6Icon } from '@primeicons/react/heading-6';
import { Text as TextIcon } from '@primeicons/react/text';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useCallback, useEffect, useRef, useState } from 'react';

const options = [
    { label: 'Normal', value: null as number | null, Icon: TextIcon },
    { label: 'Heading 1', value: 1 as number | null, Icon: Heading1Icon },
    { label: 'Heading 2', value: 2 as number | null, Icon: Heading2Icon },
    { label: 'Heading 3', value: 3 as number | null, Icon: Heading3Icon },
    { label: 'Heading 4', value: 4 as number | null, Icon: Heading4Icon },
    { label: 'Heading 5', value: 5 as number | null, Icon: Heading5Icon },
    { label: 'Heading 6', value: 6 as number | null, Icon: Heading6Icon }
];

export const HeadingUI = memo(function HeadingUI() {
    const { commands, state } = useTextEditorContext();
    const current = state.heading ?? null;
    const CurrentIcon = options.find((o) => o.value === current)?.Icon ?? TextIcon;

    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const optionRefs = useRef<HTMLElement[]>([]);
    const openRef = useRef(open);

    openRef.current = open;

    const scrollActiveIntoView = useCallback((index: number) => {
        requestAnimationFrame(() => optionRefs.current[index]?.scrollIntoView({ block: 'nearest' }));
    }, []);

    const openMenu = useCallback(() => {
        const i = options.findIndex((o) => o.value === current);
        const next = i >= 0 ? i : 0;

        setActiveIndex(next);
        setOpen(true);
        scrollActiveIntoView(next);
    }, [current, scrollActiveIntoView]);

    const closeMenu = useCallback(() => {
        setOpen(false);
        optionRefs.current = [];
    }, []);

    const toggle = useCallback(() => (openRef.current ? closeMenu() : openMenu()), [closeMenu, openMenu]);

    const select = useCallback(
        (value: number | null) => {
            if (value == null) {
                commands.paragraph();
            } else {
                commands.heading(value);
            }

            closeMenu();
        },
        [closeMenu, commands]
    );

    const move = useCallback(
        (delta: number) => {
            setActiveIndex((prev) => {
                const next = (prev + delta + options.length) % options.length;

                scrollActiveIntoView(next);

                return next;
            });
        },
        [scrollActiveIntoView]
    );

    const onKeyDown = useCallback(
        (event: React.KeyboardEvent<HTMLDivElement>) => {
            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    if (open) move(1);
                    else openMenu();

                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    if (open) move(-1);
                    else openMenu();

                    break;
                case 'Home':
                    if (open) {
                        event.preventDefault();
                        setActiveIndex(0);
                    }

                    break;
                case 'End':
                    if (open) {
                        event.preventDefault();
                        setActiveIndex(options.length - 1);
                    }

                    break;
                case 'Enter':
                case ' ':
                    event.preventDefault();
                    if (open) select(options[activeIndex]!.value);
                    else openMenu();

                    break;
                case 'Escape':
                    if (open) {
                        event.preventDefault();
                        closeMenu();
                    }

                    break;
                case 'Tab':
                    closeMenu();
                    break;
            }
        },
        [activeIndex, closeMenu, move, open, openMenu, select]
    );

    useEffect(() => {
        const onDocumentPointerdown = (event: PointerEvent) => {
            if (!openRef.current) return;

            const target = event.target;

            if (target instanceof Node && rootRef.current?.contains(target)) return;

            closeMenu();
        };

        document.addEventListener('pointerdown', onDocumentPointerdown, true);

        return () => document.removeEventListener('pointerdown', onDocumentPointerdown, true);
    }, [closeMenu]);

    return (
        <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
            <button
                type="button"
                className="flex h-7 items-center justify-center gap-1 rounded border border-slate-200 bg-white px-1.5 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Heading"
                title="Heading"
                onClick={toggle}
            >
                <CurrentIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
                <ChevronDownIcon className={cn('shrink-0 size-2.5 text-slate-400 transition-transform dark:text-zinc-500', open && 'rotate-180')} aria-hidden="true" />
            </button>
            {open && (
                <div className="absolute start-0 z-50 mt-1 w-40 overflow-y-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800" role="listbox" aria-label="Heading">
                    {options.map((option, index) => (
                        <button
                            key={option.label}
                            ref={(el) => {
                                if (el) optionRefs.current[index] = el;
                            }}
                            type="button"
                            className={cn(
                                'flex w-full items-center gap-2 rounded px-2 py-1.5 text-start text-xs transition',
                                option.value === current ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300',
                                index === activeIndex && option.value !== current ? 'bg-slate-100 dark:bg-zinc-700' : ''
                            )}
                            role="option"
                            aria-selected={option.value === current}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => select(option.value)}
                        >
                            <option.Icon className="size-3.5 shrink-0" />
                            <span className="min-w-0 flex-1 truncate">{option.label}</span>
                            {option.value === current && <CheckIcon className="shrink-0 size-2.5" aria-hidden="true" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});
