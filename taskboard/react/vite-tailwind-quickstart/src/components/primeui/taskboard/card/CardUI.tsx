import { memo, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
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
            className={classes(
                'flex cursor-pointer flex-col gap-2 rounded-lg border border-surface-200 bg-white p-3 transition-[box-shadow,opacity,border-color] hover:shadow-md dark:border-surface-700 dark:bg-surface-800',
                '[.p-taskboard-density-compact_&]:gap-1.5 [.p-taskboard-density-compact_&]:p-2',
                '[.p-taskboard-density-comfortable_&]:gap-3 [.p-taskboard-density-comfortable_&]:p-4',
                isSelected && 'border-primary ring-2 ring-primary/30 dark:border-primary',
                isDragging && 'opacity-60 shadow-lg',
                className
            )}
            data-column-status={column?.statusType}
            data-dragging={isDragging || undefined}
            data-part="card-ui"
            data-scope="taskboard"
            data-selected={isSelected || undefined}
        >
            <span className="text-sm leading-snug font-semibold text-surface-900 dark:text-surface-100">{task.title}</span>
            {task.description ? <p className="m-0 line-clamp-2 text-xs text-surface-500 dark:text-surface-400">{task.description}</p> : null}
            {task.tags?.length ? (
                <div className="flex flex-wrap gap-1">
                    {task.tags.map((tag, index) => (
                        <span className="rounded bg-surface-100 px-1.5 py-0.5 text-xs text-surface-600 dark:bg-surface-700 dark:text-surface-300" key={`${tag}-${index}`}>
                            {tag}
                        </span>
                    ))}
                </div>
            ) : null}
            {task.progress != null ? (
                <div className="flex items-center gap-1.5">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700">
                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${task.progress}%` }} />
                    </div>
                    <span className="text-xs text-surface-400">{task.progress}%</span>
                </div>
            ) : null}
            <div className="mt-auto flex items-center justify-between">
                {taskAssignees.length ? (
                    <div className="-space-x-1.5 flex items-center">
                        {taskAssignees.map((name, index) => (
                            <span
                                aria-label={name}
                                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary/10 text-[0.6rem] font-semibold text-primary dark:border-surface-800"
                                key={`${name}-${index}`}
                                role="img"
                            >
                                {initials(name)}
                            </span>
                        ))}
                    </div>
                ) : null}
                {task.subtasks?.length ? (
                    <span className="text-xs text-surface-400">
                        {completedSubtasks(task)}/{task.subtasks.length}
                    </span>
                ) : null}
                {footer}
            </div>
        </div>
    );
}

export const TaskBoardCardUI = memo(TaskBoardCardUIImpl) as typeof TaskBoardCardUIImpl;
