import { BlockQuote as BlockquoteIcon } from '@primeicons/react/block-quote';
import { Check as CheckIcon } from '@primeicons/react/check';
import { CheckSquare as CheckListIcon } from '@primeicons/react/check-square';
import { Code as CodeIcon } from '@primeicons/react/code';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { List as BulletListIcon } from '@primeicons/react/list';
import { ListOl as OrderedListIcon } from '@primeicons/react/list-ol';
import { Text as TextIcon } from '@primeicons/react/text';
import { useBlockMenuContext } from '@primeui/react-texteditor';
import { memo, useMemo } from 'react';

const TURN_INTO_ITEMS = [
    { icon: TextIcon, label: 'Text', type: 'text', command: 'text' as const },
    { icon: Heading1Icon, label: 'Heading 1', type: 'heading:1', command: 'heading1' as const },
    { icon: Heading2Icon, label: 'Heading 2', type: 'heading:2', command: 'heading2' as const },
    { icon: Heading3Icon, label: 'Heading 3', type: 'heading:3', command: 'heading3' as const },
    { icon: BulletListIcon, label: 'Bullet List', type: 'bullet_list', command: 'bulletList' as const },
    { icon: OrderedListIcon, label: 'Numbered List', type: 'ordered_list', command: 'orderedList' as const },
    { icon: CheckListIcon, label: 'Check List', type: 'check_list', command: 'checkList' as const },
    { icon: BlockquoteIcon, label: 'Blockquote', type: 'blockquote', command: 'blockquote' as const },
    { icon: CodeIcon, label: 'Code Block', type: 'code_block', command: 'codeBlock' as const }
];

export const TurnIntoSubmenuUI = memo(function TurnIntoSubmenuUI() {
    const { commands, blockType } = useBlockMenuContext();

    const items = useMemo(() => TURN_INTO_ITEMS.map((item) => ({ ...item, action: () => commands.turnInto[item.command]() })), [commands]);

    return (
        <div role="menu" className="text-editor-menu-content">
            {items.map((item) => (
                <button key={item.type} role="menuitem" type="button" className="text-editor-menu-item" onClick={item.action}>
                    <item.icon className="text-editor-menu-item-icon" />
                    <span>{item.label}</span>
                    {blockType === item.type ? <CheckIcon className="text-editor-menu-item-check-icon" /> : null}
                </button>
            ))}
        </div>
    );
});
