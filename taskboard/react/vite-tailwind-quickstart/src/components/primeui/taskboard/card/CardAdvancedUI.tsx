import { memo, type ComponentPropsWithoutRef, type ReactElement } from 'react';
import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { Calendar as CalendarIcon } from '@primeicons/react/calendar';
import { CheckSquare as CheckSquareIcon } from '@primeicons/react/check-square';
import type { TaskBoardCardRenderContext, TaskBoardItem } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { asTask, avatarColor, completedSubtasks, formatDate, initials, isOverdue, priorityTone, tagTone, toneStyle } from './cardPresentation';

type CardRenderData<T extends TaskBoardItem> = Partial<Pick<TaskBoardCardRenderContext<T>, 'column' | 'isDragging' | 'isSelected'>>;

interface TaskBoardCardAdvancedUIProps<T extends TaskBoardItem = TaskBoardItem> extends Omit<ComponentPropsWithoutRef<'div'>, 'children'>, CardRenderData<T> {
    item?: T;
    task?: T;
    formatDueDate?: (date: Date | string) => string;
}

function TaskBoardCardAdvancedUIImpl<T extends TaskBoardItem = TaskBoardItem>(props: TaskBoardCardAdvancedUIProps<T>): ReactElement {
    const { item, task: taskInput, formatDueDate = formatDate, column, isSelected = false, isDragging = false, className, ...attrs } = props;
    const task = asTask(item ?? taskInput);
    const assignee = task.assignees?.[0] ?? task.assignee ?? '';
    const hasBadges = Boolean(task.priority || task.subtasks?.length || task.description || task.dueDate);

    return (
        <div
            {...attrs}
            className={classes(
                '[color-scheme:light] dark:[color-scheme:dark] relative flex min-h-14 cursor-pointer flex-col gap-2 rounded-lg border border-surface-200 bg-surface-0 p-3 transition-[border-color,opacity,box-shadow] hover:border-primary/40 dark:border-surface-700 dark:bg-surface-800',
                '[.p-taskboard-density-compact_&]:gap-1.5 [.p-taskboard-density-compact_&]:p-2',
                '[.p-taskboard-density-comfortable_&]:gap-3 [.p-taskboard-density-comfortable_&]:p-4',
                isSelected && 'border-primary ring-2 ring-primary/30 dark:border-primary',
                isDragging && 'opacity-60 shadow-lg',
                className
            )}
            data-column-status={column?.statusType}
            data-dragging={isDragging || undefined}
            data-part="card-advanced-ui"
            data-scope="taskboard"
            data-selected={isSelected || undefined}
        >
            {task.tags?.length ? (
                <div className="flex flex-wrap gap-1" data-part="card-tags">
                    {task.tags.map((tag, index) => (
                        <span className="rounded-sm px-1.5 py-0.5 text-[0.6rem] font-semibold" data-part="card-tag" key={`${tag}-${index}`} style={toneStyle(tagTone(tag))}>
                            {tag}
                        </span>
                    ))}
                </div>
            ) : null}
            <span className="pe-8 text-sm leading-snug font-semibold text-surface-900 dark:text-surface-100" data-part="card-title">
                {task.title}
            </span>
            {hasBadges ? (
                <div className="mt-auto flex flex-wrap items-center gap-2" data-part="card-meta">
                    {task.priority ? (
                        <span className="rounded px-1.5 py-0.5 text-[0.6rem] font-bold" data-part="card-priority" style={toneStyle(priorityTone(task.priority))}>
                            {priorityTone(task.priority).label}
                        </span>
                    ) : null}
                    {task.subtasks?.length ? (
                        <span className="flex items-center gap-1 text-xs text-surface-500" data-part="card-subtasks">
                            <CheckSquareIcon aria-hidden="true" className="text-[0.65rem]" size="0.65rem" />
                            {completedSubtasks(task)}/{task.subtasks.length}
                        </span>
                    ) : null}
                    {task.description ? (
                        <span className="flex items-center text-surface-400" data-part="card-description" title="Has description">
                            <AlignLeftIcon aria-hidden="true" className="text-[0.65rem]" size="0.65rem" />
                        </span>
                    ) : null}
                    {task.dueDate ? (
                        <span className={classes('flex items-center gap-1 text-xs', isOverdue(task.dueDate) ? 'text-red-500' : 'text-surface-500')} data-part="card-due-date">
                            <CalendarIcon aria-hidden="true" className="text-[0.65rem]" size="0.65rem" />
                            {formatDueDate(task.dueDate)}
                        </span>
                    ) : null}
                </div>
            ) : null}
            {assignee ? (
                <span
                    aria-label={assignee}
                    className="absolute end-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full text-[0.6rem] font-semibold text-white"
                    data-part="card-assignee"
                    role="img"
                    style={{ background: avatarColor(assignee) }}
                >
                    {initials(assignee)}
                </span>
            ) : null}
        </div>
    );
}

export const TaskBoardCardAdvancedUI = memo(TaskBoardCardAdvancedUIImpl) as typeof TaskBoardCardAdvancedUIImpl;
