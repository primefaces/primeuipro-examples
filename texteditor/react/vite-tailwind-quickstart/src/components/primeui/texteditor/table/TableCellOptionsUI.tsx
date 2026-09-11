import { AlignLeft as AlignIcon } from '@primeicons/react/align-left';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';
import { Eraser as EraserIcon } from '@primeicons/react/eraser';
import { Grid2 as GridIcon } from '@primeicons/react/grid-2';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Square as SquareIcon } from '@primeicons/react/square';
import { useTableCellMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DISABLED = 'disabled:opacity-40 disabled:pointer-events-none';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';
const SUBMENU_ICON = 'size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]';

export const TableCellOptionsUI = memo(function TableCellOptionsUI() {
    const { isMultiCellSelected, commands, isCellMerged, submenu } = useTableCellMenuContext();

    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <button role="menuitem" type="button" className={ITEM} onMouseEnter={() => submenu.close()} onClick={() => commands.clearContents()}>
                <EraserIcon className={ICON} />
                <span>Clear Contents</span>
            </button>
            <button role="menuitem" type="button" className={`${ITEM} ${ITEM_DISABLED}`} disabled={!isMultiCellSelected} onMouseEnter={() => submenu.close()} onClick={() => commands.mergeCells()}>
                <SquareIcon className={ICON} />
                <span>Merge Cells</span>
            </button>
            <button role="menuitem" type="button" className={`${ITEM} ${ITEM_DISABLED}`} disabled={!isCellMerged} onMouseEnter={() => submenu.close()} onClick={() => commands.splitCell()}>
                <GridIcon className={ICON} />
                <span>Split Cells</span>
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
        </div>
    );
});
