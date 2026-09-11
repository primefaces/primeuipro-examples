import { AlignRight as AlignRightIcon } from '@primeicons/react/align-right';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const TextAlignRightUI = memo(function TextAlignRightUI() {
    const { commands, state } = useTextEditorContext();
    const active = state.textAlign === 'right';

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': active })}
            aria-pressed={active}
            aria-label="Align right"
            title="Align Right"
            onClick={() => commands.textAlign('right')}
        >
            <AlignRightIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
