import { Check as CheckIcon } from '@primeicons/react/check';
import { useBlockMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const textColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.8)' }
];

const bgColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.2)' }
];

export const ColorSubmenuUI = memo(function ColorSubmenuUI() {
    const { state, commands } = useBlockMenuContext();

    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <span className="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Text Color</span>
            {textColors.map((c) => (
                <button
                    key={`fg-${c.label}`}
                    type="button"
                    role="menuitem"
                    aria-pressed={(state?.foregroundColor || '') === c.value}
                    className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    onClick={() => commands.foregroundColor(c.value)}
                >
                    <span className="size-3.5 rounded-full border border-slate-300 dark:border-zinc-600 shrink-0" style={{ backgroundColor: c.value || 'var(--p-text-editor-foreground)' }} />
                    <span>{c.label}</span>
                    {(state?.foregroundColor || '') === c.value ? <CheckIcon className="size-3 ms-auto text-slate-500 dark:text-zinc-400" /> : null}
                </button>
            ))}
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <span className="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Background Color</span>
            {bgColors.map((c) => (
                <button
                    key={`bg-${c.label}`}
                    type="button"
                    role="menuitem"
                    aria-pressed={(state?.backgroundColor || '') === c.value}
                    className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    onClick={() => commands.backgroundColor(c.value)}
                >
                    <span className="size-3.5 rounded-full border border-slate-300 dark:border-zinc-600 shrink-0" style={{ backgroundColor: c.value || 'var(--p-text-editor-background)' }} />
                    <span>{c.label}</span>
                    {(state?.backgroundColor || '') === c.value ? <CheckIcon className="size-3 ms-auto text-slate-500 dark:text-zinc-400" /> : null}
                </button>
            ))}
        </div>
    );
});
