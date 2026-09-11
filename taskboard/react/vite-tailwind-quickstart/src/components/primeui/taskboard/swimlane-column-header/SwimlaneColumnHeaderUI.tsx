import { memo, type ComponentPropsWithoutRef, type ReactElement } from 'react';
import type { TaskBoardColumnModel } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { Lock as LockIcon } from '@primeicons/react/lock';

interface TaskBoardSwimlaneColumnHeaderUIProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    column?: TaskBoardColumnModel;
    itemCount?: number;
    taskCount?: number;
}

const emptyColumn: TaskBoardColumnModel = { id: '', label: '' };

function TaskBoardSwimlaneColumnHeaderUIImpl(props: TaskBoardSwimlaneColumnHeaderUIProps): ReactElement {
    const { column = emptyColumn, itemCount, taskCount, className, ...attrs } = props;
    const count = itemCount ?? taskCount ?? 0;

    return (
        <div {...attrs} className={classes('flex items-center gap-2 px-2 py-3 text-sm', className)} data-part="swimlane-column-header-ui" data-scope="taskboard" data-status={column.statusType}>
            <span className="truncate font-semibold text-surface-700 dark:text-surface-300">{column.label}</span>
            {column.locked ? (
                <span aria-label="Locked column" className="inline-flex size-4 shrink-0 items-center justify-center text-surface-400 dark:text-surface-500" role="img" title="Locked column">
                    <LockIcon aria-hidden="true" size={12} />
                </span>
            ) : null}
            <span className="min-w-5 shrink-0 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{count}</span>
        </div>
    );
}

export const TaskBoardSwimlaneColumnHeaderUI = memo(TaskBoardSwimlaneColumnHeaderUIImpl) as typeof TaskBoardSwimlaneColumnHeaderUIImpl;
