import { memo, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { Avatar } from '@primereact/ui/avatar';
import { Tag } from '@primereact/ui/tag';
import type { TaskBoardCardRenderContext, TaskBoardItem } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { asTask, assignees, completedSubtasks, initials } from './cardPresentation';

type CardRenderData<T extends TaskBoardItem> = Partial<Pick<TaskBoardCardRenderContext<T>, 'column' | 'isDragging' | 'isSelected'>>;

interface TaskBoardCardUIProps<T extends TaskBoardItem = TaskBoardItem> extends Omit<ComponentPropsWithoutRef<'div'>, 'children'>, CardRenderData<T> {
    item?: T;
    task?: T;
    footer?: ReactNode;
}

function TaskBoardCardUIImpl<T extends TaskBoardItem = TaskBoardItem>(props: TaskBoardCardUIProps<T>): ReactElement {
    const { item, task: taskInput, column, isSelected = false, isDragging = false, footer, className, ...attrs } = props;
    const task = asTask(item ?? taskInput);
    const taskAssignees = assignees(task);

    return (
        <div
            {...attrs}
            className={classes('taskboard-card', isSelected && 'taskboard-card-ui--selected', isDragging && 'taskboard-card-ui--dragging', className)}
            data-column-status={column?.statusType}
            data-dragging={isDragging || undefined}
            data-part="card-ui"
            data-scope="taskboard"
            data-selected={isSelected || undefined}
        >
            <span className="taskboard-card-title">{task.title}</span>
            {task.description ? <p className="taskboard-card-description">{task.description}</p> : null}
            {task.tags?.length ? (
                <div className="taskboard-card-tags">
                    {task.tags.map((tag, index) => (
                        <Tag key={`${tag}-${index}`} severity="secondary">
                            {tag}
                        </Tag>
                    ))}
                </div>
            ) : null}
            {task.progress != null ? (
                <div className="taskboard-card-progress">
                    <div className="taskboard-card-progress-track">
                        <div className="taskboard-card-progress-fill" style={{ width: `${task.progress}%` }} />
                    </div>
                    <span className="taskboard-card-progress-label">{task.progress}%</span>
                </div>
            ) : null}
            <div className="taskboard-card-footer">
                {taskAssignees.length ? (
                    <div className="taskboard-card-assignees">
                        {taskAssignees.map((name, index) => (
                            <Avatar.Root aria-label={name} className="p-avatar-circle" key={`${name}-${index}`} role="img">
                                <Avatar.Fallback>{initials(name)}</Avatar.Fallback>
                            </Avatar.Root>
                        ))}
                    </div>
                ) : null}
                {task.subtasks?.length ? (
                    <span className="taskboard-card-subtask-count">
                        {completedSubtasks(task)}/{task.subtasks.length}
                    </span>
                ) : null}
                {footer}
            </div>
        </div>
    );
}

export const TaskBoardCardUI = memo(TaskBoardCardUIImpl) as typeof TaskBoardCardUIImpl;
