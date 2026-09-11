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
import type { UsePopoverOpenChangeEvent } from '@primereact/types/headless/popover';
import { cn } from '@primeuix/utils';
import { Popover } from '@primereact/ui/popover';
import { memo, useMemo, useState } from 'react';

export interface TurnIntoUIProps {
    onDismiss?: () => void;
}

const focusFirst = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

const TURN_INTO_OPTIONS = [
    { key: 'text', label: 'Text', icon: TextIcon },
    { key: 'heading1', label: 'Heading 1', icon: Heading1Icon },
    { key: 'heading2', label: 'Heading 2', icon: Heading2Icon },
    { key: 'heading3', label: 'Heading 3', icon: Heading3Icon },
    { key: 'bulletList', label: 'Bullet List', icon: BulletListIcon },
    { key: 'orderedList', label: 'Numbered List', icon: OrderedListIcon },
    { key: 'checkList', label: 'Checklist', icon: CheckListIcon },
    { key: 'blockquote', label: 'Blockquote', icon: BlockquoteIcon },
    { key: 'codeBlock', label: 'Code Block', icon: CodeIcon }
] as const;

export const TurnIntoUI = memo(function TurnIntoUI({ onDismiss }: TurnIntoUIProps) {
    const { commands, state } = useTextEditorContext();
    const [open, setOpen] = useState(false);

    const options = useMemo(() => TURN_INTO_OPTIONS.map((o) => ({ ...o, action: () => commands.turnInto[o.key]() })), [commands]);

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

    const apply = (action: () => void) => {
        action();
        setOpen(false);
        onDismiss?.();
    };

    return (
        <Popover.Root open={open} onOpenChange={(event: UsePopoverOpenChangeEvent) => setOpen(!!event.value)}>
            <Popover.Trigger className="text-editor-toolbar-item" aria-haspopup="menu" aria-label="Turn into" title="Turn Into">
                <SyncIcon className="text-editor-toolbar-item-icon" />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner>
                    <Popover.Popup>
                        <Popover.Content>
                            <div className="text-editor-turn-into-grid">
                                {options.map((option, index) => {
                                    const Icon = option.icon;

                                    return (
                                        <button
                                            key={option.key}
                                            ref={index === 0 ? focusFirst : undefined}
                                            type="button"
                                            className={cn('text-editor-turn-into-grid-btn', { 'text-editor-turn-into-grid-btn-active': activeType === option.key })}
                                            title={option.label}
                                            aria-label={option.label}
                                            onClick={() => apply(option.action)}
                                        >
                                            <Icon className="text-editor-turn-into-grid-icon" />
                                        </button>
                                    );
                                })}
                            </div>
                        </Popover.Content>
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
});
