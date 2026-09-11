import { memo, type ComponentPropsWithoutRef, type ReactElement } from 'react';
import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { Calendar as CalendarIcon } from '@primeicons/react/calendar';
import { CheckSquare as CheckSquareIcon } from '@primeicons/react/check-square';
import { Avatar } from '@primereact/ui/avatar';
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
            className={classes('taskboard-card-advanced', isSelected && 'taskboard-card-ui--selected', isDragging && 'taskboard-card-ui--dragging', className)}
            data-column-status={column?.statusType}
            data-dragging={isDragging || undefined}
            data-part="card-advanced-ui"
            data-scope="taskboard"
            data-selected={isSelected || undefined}
        >
            {task.tags?.length ? (
                <div className="taskboard-card-advanced-tags" data-part="card-tags">
                    {task.tags.map((tag, index) => (
                        <span className="taskboard-card-advanced-tag" data-part="card-tag" key={`${tag}-${index}`} style={toneStyle(tagTone(tag))}>
                            {tag}
                        </span>
                    ))}
                </div>
            ) : null}
            <span className="taskboard-card-advanced-title" data-part="card-title">
                {task.title}
            </span>
            {hasBadges ? (
                <div className="taskboard-card-advanced-badges" data-part="card-meta">
                    {task.priority ? (
                        <span className="taskboard-card-advanced-priority" data-part="card-priority" style={toneStyle(priorityTone(task.priority))}>
                            {priorityTone(task.priority).label}
                        </span>
                    ) : null}
                    {task.subtasks?.length ? (
                        <span className="taskboard-card-advanced-subtasks" data-part="card-subtasks">
                            <CheckSquareIcon aria-hidden="true" style={{ fontSize: '0.65rem' }} />
                            {completedSubtasks(task)}/{task.subtasks.length}
                        </span>
                    ) : null}
                    {task.description ? (
                        <span className="taskboard-card-advanced-desc-icon" data-part="card-description" title="Has description">
                            <AlignLeftIcon aria-hidden="true" style={{ fontSize: '0.65rem' }} />
                        </span>
                    ) : null}
                    {task.dueDate ? (
                        <span className={classes('taskboard-card-advanced-due', isOverdue(task.dueDate) && 'taskboard-card-advanced-due-overdue')} data-part="card-due-date">
                            <CalendarIcon aria-hidden="true" style={{ fontSize: '0.65rem' }} />
                            {formatDueDate(task.dueDate)}
                        </span>
                    ) : null}
                </div>
            ) : null}
            {assignee ? (
                <Avatar.Root aria-label={assignee} className="taskboard-card-advanced-avatar p-avatar-circle" data-part="card-assignee" role="img" style={{ background: avatarColor(assignee), color: '#fff' }}>
                    <Avatar.Fallback>{initials(assignee)}</Avatar.Fallback>
                </Avatar.Root>
            ) : null}
        </div>
    );
}

export const TaskBoardCardAdvancedUI = memo(TaskBoardCardAdvancedUIImpl) as typeof TaskBoardCardAdvancedUIImpl;
