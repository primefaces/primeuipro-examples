import { ChevronRight } from '@primeicons/react/chevron-right';
import { Clipboard as ClipboardIcon } from '@primeicons/react/clipboard';
import { Copy as CopyIcon } from '@primeicons/react/copy';
import { Palette as PaletteIcon } from '@primeicons/react/palette';
import { Sync as SyncIcon } from '@primeicons/react/sync';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { useBlockMenuContext } from '@primeui/react-texteditor';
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

    return (
        <div role="menu" aria-label={blockTypeLabels[blockType] ?? blockType} className="text-editor-menu-content">
            <span className="text-editor-menu-category">{blockTypeLabels[blockType] ?? blockType}</span>
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" type="button" aria-haspopup="menu" aria-expanded={submenu.active === 'turnInto'} className="text-editor-menu-item" onMouseEnter={(e) => submenu.open('turnInto', e.currentTarget)}>
                <SyncIcon className="text-editor-menu-item-icon" />
                <span>Turn Into</span>
                <ChevronRight className="text-editor-menu-item-submenu-icon" />
            </button>
            <button role="menuitem" type="button" aria-haspopup="menu" aria-expanded={submenu.active === 'color'} className="text-editor-menu-item" onMouseEnter={(e) => submenu.open('color', e.currentTarget)}>
                <PaletteIcon className="text-editor-menu-item-icon" />
                <span>Color</span>
                <ChevronRight className="text-editor-menu-item-submenu-icon" />
            </button>
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" type="button" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.duplicate()}>
                <CopyIcon className="text-editor-menu-item-icon" />
                <span>Duplicate</span>
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" onMouseEnter={() => submenu.close()} onClick={() => commands.copyToClipboard()}>
                <ClipboardIcon className="text-editor-menu-item-icon" />
                <span>Copy to Clipboard</span>
            </button>
            <span role="separator" className="text-editor-menu-separator" />
            <button role="menuitem" type="button" className="text-editor-menu-item text-editor-menu-item-danger" onMouseEnter={() => submenu.close()} onClick={() => commands.deleteBlock()}>
                <TrashIcon className="text-editor-menu-item-icon" />
                <span>Delete</span>
            </button>
        </div>
    );
});
