import { Plus as PlusIcon } from '@primeicons/react/plus';
import { useTableControlsContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const BTN = 'absolute inline-flex items-center justify-center size-5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 cursor-pointer shadow-sm hover:bg-slate-50 dark:hover:bg-zinc-700 p-0';
const ICON = 'size-3 text-slate-500 dark:text-zinc-400';

export const TableControlsUI = memo(function TableControlsUI() {
    const { position, commands } = useTableControlsContext();

    if (!position) return null;

    return (
        <>
            {position.isLastColumn ? (
                <button
                    type="button"
                    className={BTN}
                    aria-label="Add column"
                    style={{
                        left: `${position.tableRect.right + 4}px`,
                        top: `${position.cellRect.top + position.cellRect.height / 2 - 10}px`
                    }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={commands.addColumn}
                >
                    <PlusIcon className={ICON} />
                </button>
            ) : null}
            {position.isLastRow ? (
                <button
                    type="button"
                    className={BTN}
                    aria-label="Add row"
                    style={{
                        left: `${position.cellRect.left + position.cellRect.width / 2 - 10}px`,
                        top: `${position.tableRect.bottom + 4}px`
                    }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={commands.addRow}
                >
                    <PlusIcon className={ICON} />
                </button>
            ) : null}
        </>
    );
});
