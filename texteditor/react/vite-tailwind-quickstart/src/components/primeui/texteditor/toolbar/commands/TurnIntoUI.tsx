import { BlockQuote as BlockquoteIcon } from '@primeicons/react/block-quote';
import { CheckSquare as CheckListIcon } from '@primeicons/react/check-square';
import { Code as CodeIcon } from '@primeicons/react/code';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { List as BulletListIcon } from '@primeicons/react/list';
import { ListOl as OrderedListIcon } from '@primeicons/react/list-ol';
import { Sync as SyncIcon } from '@primeicons/react/sync';
import { Text as TextIcon } from '@primeicons/react/text';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useId, useMemo, useRef } from 'react';

export interface TurnIntoUIProps {
    onDismiss?: () => void;
}

const TURN_INTO_OPTIONS = [
    { key: 'text', label: 'Text', Icon: TextIcon },
    { key: 'heading1', label: 'Heading 1', Icon: Heading1Icon },
    { key: 'heading2', label: 'Heading 2', Icon: Heading2Icon },
    { key: 'heading3', label: 'Heading 3', Icon: Heading3Icon },
    { key: 'bulletList', label: 'Bullet List', Icon: BulletListIcon },
    { key: 'orderedList', label: 'Numbered List', Icon: OrderedListIcon },
    { key: 'checkList', label: 'Checklist', Icon: CheckListIcon },
    { key: 'blockquote', label: 'Blockquote', Icon: BlockquoteIcon },
    { key: 'codeBlock', label: 'Code Block', Icon: CodeIcon }
] as const;

export const TurnIntoUI = memo(function TurnIntoUI({ onDismiss }: TurnIntoUIProps) {
    const { commands, state } = useTextEditorContext();
    const popoverRef = useRef<HTMLDivElement | null>(null);
    const id = useId();
    const popoverId = `turn-into-popover-${id}`;
    const anchorName = `--turn-into-anchor-${id.replace(/[^\w]/g, '')}`;

    const apply = (fn: () => void) => {
        fn();
        popoverRef.current?.hidePopover?.();
        onDismiss?.();
    };

    const activeType = useMemo(() => {
        if (state.heading === 1) return 'heading1';

        if (state.heading === 2) return 'heading2';

        if (state.heading === 3) return 'heading3';

        if (state.bulletList) return 'bulletList';

        if (state.orderedList) return 'orderedList';

        if (state.checkList) return 'checkList';

        if (state.blockquote) return 'blockquote';

        return 'text';
    }, [state.heading, state.bulletList, state.orderedList, state.checkList, state.blockquote]);

    const options = useMemo(() => TURN_INTO_OPTIONS.map((o) => ({ ...o, action: () => commands.turnInto[o.key]() })), [commands]);

    return (
        <>
            <button
                type="button"
                className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
                title="Turn Into"
                aria-haspopup="menu"
                aria-label="Turn into"
                popoverTarget={popoverId}
                style={{ anchorName } as React.CSSProperties}
            >
                <SyncIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
            </button>

            <div
                id={popoverId}
                ref={popoverRef}
                popover="auto"
                className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-1 m-0"
                style={
                    {
                        positionAnchor: anchorName,
                        top: 'anchor(bottom)',
                        left: 'anchor(left)',
                        positionArea: 'block-end span-inline-end',
                        marginTop: '0.25rem'
                    } as React.CSSProperties
                }
            >
                <div className="grid grid-cols-3 gap-1 p-0.5">
                    {options.map((opt) => (
                        <button
                            key={opt.key}
                            type="button"
                            className={cn(
                                'inline-flex items-center justify-center size-8 rounded border-0 cursor-pointer transition-colors',
                                activeType === opt.key ? 'bg-slate-200 dark:bg-zinc-600 text-slate-900 dark:text-zinc-100' : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-700 hover:text-slate-700 dark:hover:text-zinc-200'
                            )}
                            title={opt.label}
                            onClick={() => apply(opt.action)}
                        >
                            <opt.Icon className="size-4" />
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
});
