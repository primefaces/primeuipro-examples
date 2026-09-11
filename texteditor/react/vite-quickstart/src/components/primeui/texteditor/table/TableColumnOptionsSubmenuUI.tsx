import { useTableColumnMenuContext } from '@primeui/react-texteditor';
import { AlignmentSubmenuUI } from './AlignmentSubmenuUI';
import { ColorSubmenuUI } from './ColorSubmenuUI';
import { memo } from 'react';

export const TableColumnOptionsSubmenuUI = memo(function TableColumnOptionsSubmenuUI() {
    const { submenu, commands } = useTableColumnMenuContext();

    if (submenu.active === 'color') return <ColorSubmenuUI commands={commands} />;

    if (submenu.active === 'alignment') return <AlignmentSubmenuUI commands={commands} />;

    return null;
});
