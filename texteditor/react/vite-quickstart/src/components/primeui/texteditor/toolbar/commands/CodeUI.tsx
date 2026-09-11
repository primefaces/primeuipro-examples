import { Code as CodeIcon } from '@primeicons/react/code';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useCallback } from 'react';

export const CodeUI = memo(function CodeUI() {
    const { commands, state } = useTextEditorContext();
    const active = state.code || state.codeBlock;
    const onClick = useCallback(() => (state.codeBlock || !state.hasSelection ? commands.codeBlock() : commands.code()), [commands, state.codeBlock, state.hasSelection]);

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': active })} aria-pressed={active} aria-label="Code" title="Code" onClick={onClick}>
            <CodeIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
