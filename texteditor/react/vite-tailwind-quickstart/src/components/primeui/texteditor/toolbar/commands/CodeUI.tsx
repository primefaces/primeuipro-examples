import { Code as CodeIcon } from '@primeicons/react/code';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useCallback } from 'react';

export const CodeUI = memo(function CodeUI() {
    const { commands, state } = useTextEditorContext();
    const active = state.code || state.codeBlock;
    const onClick = useCallback(() => (state.codeBlock || !state.hasSelection ? commands.codeBlock() : commands.code()), [commands, state.codeBlock, state.hasSelection]);

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': active })}
            aria-pressed={active}
            aria-label="Code"
            title="Code"
            onClick={onClick}
        >
            <CodeIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
