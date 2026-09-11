import { Check as CheckIcon } from '@primeicons/react/check';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';

const baseOptions = [
    { label: 'Arial', value: 'Arial' },
    { label: 'Brush Script MT', value: 'Brush Script' },
    { label: 'Courier New', value: 'Courier New' },
    { label: 'Garamond', value: 'Garamond' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Tahoma', value: 'Tahoma' },
    { label: 'Verdana', value: 'Verdana' },
    { label: 'Times New Roman', value: 'Times New Roman' },
    { label: 'Trebuchet MS', value: 'Trebuchet MS' }
];

export const FontFamilyUI = memo(function FontFamilyUI() {
    const { commands, state } = useTextEditorContext();
    const current = state.fontFamily;

    const options = useMemo(() => {
        if (current && !baseOptions.some((o) => o.value === current)) {
            return [{ label: current, value: current }, ...baseOptions];
        }

        return baseOptions;
    }, [current]);

    const selectedLabel = options.find((o) => o.value === current)?.label ?? 'Font';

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
    }, [current, options, scrollActiveIntoView]);

    const closeMenu = useCallback(() => {
        setOpen(false);
        optionRefs.current = [];
    }, []);

    const toggle = useCallback(() => (openRef.current ? closeMenu() : openMenu()), [closeMenu, openMenu]);

    const select = useCallback(
        (value: string) => {
            commands.fontFamily(value);
            closeMenu();
        },
        [closeMenu, commands]
    );

    const move = useCallback(
        (delta: number) => {
            const count = options.length;

            if (!count) return;

            setActiveIndex((prev) => {
                const next = (prev + delta + count) % count;

                scrollActiveIntoView(next);

                return next;
            });
        },
        [options.length, scrollActiveIntoView]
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
        [activeIndex, closeMenu, move, open, openMenu, options, select]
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
                className="flex h-7 min-w-20 items-center justify-between gap-1.5 rounded border border-slate-200 bg-white px-2 text-xs text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Font family"
                title="Font Family"
                onClick={toggle}
            >
                <span className="min-w-0 flex-1 truncate text-start">{selectedLabel}</span>
                <ChevronDownIcon className={cn('shrink-0 size-2.5 text-slate-400 transition-transform dark:text-zinc-500', open && 'rotate-180')} aria-hidden="true" />
            </button>
            {open && (
                <div className="absolute start-0 z-50 mt-1 max-h-64 w-44 overflow-y-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800" role="listbox" aria-label="Font family">
                    {options.map((option, index) => (
                        <button
                            key={option.value}
                            ref={(el) => {
                                if (el) optionRefs.current[index] = el;
                            }}
                            type="button"
                            className={cn(
                                'flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-start text-xs transition',
                                option.value === current ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300',
                                index === activeIndex && option.value !== current ? 'bg-slate-100 dark:bg-zinc-700' : ''
                            )}
                            role="option"
                            aria-selected={option.value === current}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => select(option.value)}
                        >
                            <span className="min-w-0 truncate" style={{ fontFamily: option.value }}>
                                {option.label}
                            </span>
                            {option.value === current && <CheckIcon className="shrink-0 size-2.5" aria-hidden="true" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
});
