import { AlignCenter as AlignCenterIcon } from '@primeicons/react/align-center';
import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { AlignRight as AlignRightIcon } from '@primeicons/react/align-right';
import { memo } from 'react';

export interface AlignmentSubmenuUIProps {
    commands: { align: (direction: 'left' | 'center' | 'right' | 'justify') => void };
}

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

export const AlignmentSubmenuUI = memo(function AlignmentSubmenuUI({ commands }: AlignmentSubmenuUIProps) {
    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.align('left')}>
                <AlignLeftIcon className={ICON} />
                <span>Left</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.align('center')}>
                <AlignCenterIcon className={ICON} />
                <span>Center</span>
            </button>
            <button type="button" role="menuitem" className={ITEM} onClick={() => commands.align('right')}>
                <AlignRightIcon className={ICON} />
                <span>Right</span>
            </button>
        </div>
    );
});
