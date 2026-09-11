import { ChevronRight } from '@primeicons/react/chevron-right';
import { Clipboard as ClipboardIcon } from '@primeicons/react/clipboard';
import { Copy as CopyIcon } from '@primeicons/react/copy';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Sync as SyncIcon } from '@primeicons/react/sync';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { useBlockMenuContext, useSubmenuSnapshot } from '@primeui/react-texteditor';
import { memo } from 'react';

const blockTypeLabels: Record<string, string> = {
    text: 'Text',
    'heading:1': 'Heading 1',
    'heading:2': 'Heading 2',
    'heading:3': 'Heading 3',
    blockquote: 'Quote',
    code_block: 'Code',
    bullet_list: 'Bullet List',
    ordered_list: 'Numbered List',
    check_list: 'Checklist',
    horizontal_rule: 'Divider',
    table: 'Table',
    image: 'Image'
};

export const BlockMenuUI = memo(function BlockMenuUI() {
    const { commands, blockType, submenu } = useBlockMenuContext();
    const openSubmenu = useSubmenuSnapshot(submenu).active;
    const label = blockTypeLabels[blockType] ?? blockType;

    return (
        <div role="menu" aria-label={label} className="flex flex-col py-1 min-w-40">
            <span className="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">{label}</span>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={openSubmenu === 'turnInto'}
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                onMouseEnter={(e) => submenu.open('turnInto', e.currentTarget)}
            >
                <SyncIcon className="size-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Turn Into</span>
                <ChevronRight className="size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]" />
            </button>
            <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={openSubmenu === 'color'}
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                onMouseEnter={(e) => submenu.open('color', e.currentTarget)}
            >
                <PaletteIcon className="size-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Color</span>
                <ChevronRight className="size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]" />
            </button>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button
                type="button"
                role="menuitem"
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                onMouseEnter={() => submenu.close()}
                onClick={() => commands.duplicate()}
            >
                <CopyIcon className="size-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Duplicate</span>
            </button>
            <button
                type="button"
                role="menuitem"
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                onMouseEnter={() => submenu.close()}
                onClick={() => commands.copyToClipboard()}
            >
                <ClipboardIcon className="size-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Copy to Clipboard</span>
            </button>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button
                type="button"
                role="menuitem"
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                onMouseEnter={() => submenu.close()}
                onClick={() => commands.deleteBlock()}
            >
                <TrashIcon className="size-3.5 text-slate-500 dark:text-zinc-400" />
                <span>Delete</span>
            </button>
        </div>
    );
});
