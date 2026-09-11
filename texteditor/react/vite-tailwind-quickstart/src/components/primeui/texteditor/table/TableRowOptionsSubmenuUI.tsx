import { useTableRowMenuContext } from '@primeui/react-texteditor';
import { AlignmentSubmenuUI } from './AlignmentSubmenuUI';
import { ColorSubmenuUI } from './ColorSubmenuUI';
import { memo } from 'react';

export const TableRowOptionsSubmenuUI = memo(function TableRowOptionsSubmenuUI() {
    const { submenu, commands } = useTableRowMenuContext();

    if (submenu.active === 'color') return <ColorSubmenuUI commands={commands} />;

    if (submenu.active === 'alignment') return <AlignmentSubmenuUI commands={commands} />;

    return null;
});
