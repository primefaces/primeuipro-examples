import { AlignCenter as AlignCenterIcon } from '@primeicons/react/align-center';
import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { AlignRight as AlignRightIcon } from '@primeicons/react/align-right';
import { memo } from 'react';

export interface AlignmentSubmenuUIProps {
    commands: { align: (direction: 'left' | 'center' | 'right' | 'justify') => void };
}

export const AlignmentSubmenuUI = memo(function AlignmentSubmenuUI({ commands }: AlignmentSubmenuUIProps) {
    return (
        <>
            <button role="menuitem" type="button" className="text-editor-menu-item" onClick={() => commands.align('left')}>
                <AlignLeftIcon className="text-editor-menu-item-icon" />
                <span>Left</span>
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" onClick={() => commands.align('center')}>
                <AlignCenterIcon className="text-editor-menu-item-icon" />
                <span>Center</span>
            </button>
            <button role="menuitem" type="button" className="text-editor-menu-item" onClick={() => commands.align('right')}>
                <AlignRightIcon className="text-editor-menu-item-icon" />
                <span>Right</span>
            </button>
        </>
    );
});
