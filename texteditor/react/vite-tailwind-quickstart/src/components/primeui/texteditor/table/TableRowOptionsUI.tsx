import { AlignLeft as AlignIcon } from '@primeicons/react/align-left';
import { ArrowDown as ArrowDownIcon } from '@primeicons/react/arrow-down';
import { ArrowUp as ArrowUpIcon } from '@primeicons/react/arrow-up';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';
import { ChevronUp as ChevronUpIcon } from '@primeicons/react/chevron-up';
import { Copy as CopyIcon } from '@primeicons/react/copy';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Times as TimesIcon } from '@primeicons/react/times';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { useTableRowMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DANGER = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DISABLED = 'disabled:opacity-60 disabled:pointer-events-none';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';
const SUBMENU_ICON = 'size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]';

export const TableRowOptionsUI = memo(function TableRowOptionsUI() {
    const { rowIndex, rowCount, commands, submenu } = useTableRowMenuContext();

    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={() => submenu.close()} onClick={() => commands.insertBefore()}>
                <ArrowUpIcon className={ICON} />
                <span>Insert Before</span>
            </button>
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={() => submenu.close()} onClick={() => commands.insertAfter()}>
                <ArrowDownIcon className={ICON} />
                <span>Insert After</span>
            </button>
            <button role="menuitem" type="button" className={`${ITEM} ${ITEM_DISABLED}`} disabled={rowIndex === 0} onMouseEnter={() => submenu.close()} onClick={() => commands.moveUp()}>
                <ChevronUpIcon className={ICON} />
                <span>Move Up</span>
            </button>
            <button role="menuitem" type="button" className={`${ITEM} ${ITEM_DISABLED}`} disabled={rowIndex === rowCount - 1} onMouseEnter={() => submenu.close()} onClick={() => commands.moveDown()}>
                <ChevronDownIcon className={ICON} />
                <span>Move Down</span>
            </button>
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={() => submenu.close()} onClick={() => commands.duplicate()}>
                <CopyIcon className={ICON} />
                <span>Duplicate</span>
            </button>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={(e) => submenu.open('color', e.currentTarget)}>
                <PaletteIcon className={ICON} />
                <span>Color</span>
                <ChevronRightIcon className={SUBMENU_ICON} />
            </button>
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={(e) => submenu.open('alignment', e.currentTarget)}>
                <AlignIcon className={ICON} />
                <span>Alignment</span>
                <ChevronRightIcon className={SUBMENU_ICON} />
            </button>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button role="menuitem" type="button" className={ITEM_DANGER} onMouseEnter={() => submenu.close()} onClick={() => commands.delete()}>
                <TrashIcon className={ICON} />
                <span>Delete Row</span>
            </button>
            <span role="separator" className="block h-px bg-slate-200 dark:bg-zinc-700 my-1" />
            <button role="menuitem" type="button" className={ITEM_DANGER} onMouseEnter={() => submenu.close()} onClick={() => commands.deleteTable()}>
                <TimesIcon className={ICON} />
                <span>Delete Table</span>
            </button>
        </div>
    );
});
