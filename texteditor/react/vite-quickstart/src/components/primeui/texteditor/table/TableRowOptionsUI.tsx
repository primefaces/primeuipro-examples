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

export const TableRowOptionsUI = memo(function TableRowOptionsUI() {
    const { rowIndex, rowCount, commands, submenu } = useTableRowMenuContext();

    return (
        <div role="menu" className="text-editor-menu-content">
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.insertBefore()}>
                <ArrowUpIcon className="text-editor-menu-item-icon" />
                <span>Insert Before</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.insertAfter()}>
                <ArrowDownIcon className="text-editor-menu-item-icon" />
                <span>Insert After</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" disabled={rowIndex === 0} onMouseEnter={() => submenu.close()} onClick={() => commands.moveUp()}>
                <ChevronUpIcon className="text-editor-menu-item-icon" />
                <span>Move Up</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" disabled={rowIndex === rowCount - 1} onMouseEnter={() => submenu.close()} onClick={() => commands.moveDown()}>
                <ChevronDownIcon className="text-editor-menu-item-icon" />
                <span>Move Down</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.duplicate()}>
                <CopyIcon className="text-editor-menu-item-icon" />
                <span>Duplicate</span>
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
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" className="text-editor-menu-item text-editor-menu-item-danger" onMouseEnter={() => submenu.close()} onClick={() => commands.delete()}>
                <TrashIcon className="text-editor-menu-item-icon" />
                <span>Delete Row</span>
            </button>
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" className="text-editor-menu-item text-editor-menu-item-danger" onMouseEnter={() => submenu.close()} onClick={() => commands.deleteTable()}>
                <TimesIcon className="text-editor-menu-item-icon" />
                <span>Delete Table</span>
            </button>
        </div>
    );
});
