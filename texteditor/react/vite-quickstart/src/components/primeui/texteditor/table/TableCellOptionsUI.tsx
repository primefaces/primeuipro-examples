import { AlignLeft as AlignIcon } from '@primeicons/react/align-left';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';
import { Eraser as EraserIcon } from '@primeicons/react/eraser';
import { Grid2 as GridIcon } from '@primeicons/react/grid-2';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Square as SquareIcon } from '@primeicons/react/square';
import { useTableCellMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const TableCellOptionsUI = memo(function TableCellOptionsUI() {
    const { isMultiCellSelected, commands, isCellMerged, submenu } = useTableCellMenuContext();

    return (
        <div role="menu" className="text-editor-menu-content">
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.clearContents()}>
                <EraserIcon className="text-editor-menu-item-icon" />
                <span>Clear Contents</span>
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" disabled={!isMultiCellSelected} onMouseEnter={() => submenu.close()} onClick={() => commands.mergeCells()}>
                <SquareIcon className="text-editor-menu-item-icon" />
                <span>Merge Cells</span>
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" disabled={!isCellMerged} onMouseEnter={() => submenu.close()} onClick={() => commands.splitCell()}>
                <GridIcon className="text-editor-menu-item-icon" />
                <span>Split Cells</span>
            </button>
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" type="button" className="text-editor-menu-item" onMouseEnter={(e) => submenu.open('color', e.currentTarget)}>
                <PaletteIcon className="text-editor-menu-item-icon" />
                <span>Color</span>
                <ChevronRightIcon className="text-editor-menu-item-submenu-icon" />
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" onMouseEnter={(e) => submenu.open('alignment', e.currentTarget)}>
                <AlignIcon className="text-editor-menu-item-icon" />
                <span>Alignment</span>
                <ChevronRightIcon className="text-editor-menu-item-submenu-icon" />
            </button>
        </div>
    );
});
