import { memo, type ComponentPropsWithoutRef, type ReactElement } from 'react';
import { Tag } from '@primereact/ui/tag';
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
        <div {...attrs} className={classes('taskboard-swimlane-column-header', className)} data-part="swimlane-column-header-ui" data-scope="taskboard" data-status={column.statusType}>
            <span className="taskboard-swimlane-column-header-title">{column.label}</span>
            {column.locked ? (
                <span aria-label="Locked column" className="taskboard-swimlane-column-header-lock" role="img" title="Locked column">
                    <LockIcon aria-hidden="true" size={12} />
                </span>
            ) : null}
            <Tag rounded severity="secondary">
                {String(count)}
            </Tag>
        </div>
    );
}

export const TaskBoardSwimlaneColumnHeaderUI = memo(TaskBoardSwimlaneColumnHeaderUIImpl) as typeof TaskBoardSwimlaneColumnHeaderUIImpl;
