import { BlockQuote as BlockquoteIcon } from '@primeicons/react/block-quote';
import { Code as CodeIcon } from '@primeicons/react/code';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { List as BulletListIcon } from '@primeicons/react/list';
import { ListCheck as CheckListIcon } from '@primeicons/react/list-check';
import { ListOl as OrderedListIcon } from '@primeicons/react/list-ol';
import { Text as TextIcon } from '@primeicons/react/text';
import { useBlockMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

export const TurnIntoSubmenuUI = memo(function TurnIntoSubmenuUI() {
    const { commands } = useBlockMenuContext();

    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.text()}>
                <TextIcon className={ICON} />
                <span>Text</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.heading1()}>
                <Heading1Icon className={ICON} />
                <span>Heading 1</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.heading2()}>
                <Heading2Icon className={ICON} />
                <span>Heading 2</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.heading3()}>
                <Heading3Icon className={ICON} />
                <span>Heading 3</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.bulletList()}>
                <BulletListIcon className={ICON} />
                <span>Bullet List</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.orderedList()}>
                <OrderedListIcon className={ICON} />
                <span>Numbered List</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.checkList()}>
                <CheckListIcon className={ICON} />
                <span>Check List</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.blockquote()}>
                <BlockquoteIcon className={ICON} />
                <span>Blockquote</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.turnInto.codeBlock()}>
                <CodeIcon className={ICON} />
                <span>Code Block</span>
            </button>
        </div>
    );
});
