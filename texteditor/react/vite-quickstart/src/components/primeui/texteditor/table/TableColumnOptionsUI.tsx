import { AlignLeft as AlignIcon } from '@primeicons/react/align-left';
import { ArrowLeft as ArrowLeftIcon } from '@primeicons/react/arrow-left';
import { ArrowRight as ArrowRightIcon } from '@primeicons/react/arrow-right';
import { ChevronLeft as ChevronLeftIcon } from '@primeicons/react/chevron-left';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';
import { Copy as CopyIcon } from '@primeicons/react/copy';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { useTableColumnMenuContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const TableColumnOptionsUI = memo(function TableColumnOptionsUI() {
    const { colCount, colIndex, commands, submenu } = useTableColumnMenuContext();

    return (
        <div role="menu" className="text-editor-menu-content">
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.insertBefore()}>
                <ArrowLeftIcon className="text-editor-menu-item-icon" />
                <span>Insert Before</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.insertAfter()}>
                <ArrowRightIcon className="text-editor-menu-item-icon" />
                <span>Insert After</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" disabled={colIndex === 0} onMouseEnter={() => submenu.close()} onClick={() => commands.moveLeft()}>
                <ChevronLeftIcon className="text-editor-menu-item-icon" />
                <span>Move Left</span>
            </button>
            <button role="menuitem" className="text-editor-menu-item" disabled={colIndex === colCount - 1} onMouseEnter={() => submenu.close()} onClick={() => commands.moveRight()}>
                <ChevronRightIcon className="text-editor-menu-item-icon" />
                <span>Move Right</span>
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
                <span>Delete Column</span>
            </button>
        </div>
    );
});
