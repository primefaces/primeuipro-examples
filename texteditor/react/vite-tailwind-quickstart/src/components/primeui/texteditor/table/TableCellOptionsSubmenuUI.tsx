import { useTableCellMenuContext } from '@primeui/react-texteditor';
import { AlignmentSubmenuUI } from './AlignmentSubmenuUI';
import { ColorSubmenuUI } from './ColorSubmenuUI';
import { memo } from 'react';

export const TableCellOptionsSubmenuUI = memo(function TableCellOptionsSubmenuUI() {
    const { submenu, commands } = useTableCellMenuContext();

    if (submenu.active === 'color') return <ColorSubmenuUI commands={commands} />;

    if (submenu.active === 'alignment') return <AlignmentSubmenuUI commands={commands} />;

    return null;
});
