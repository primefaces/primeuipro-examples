import { memo, type ComponentPropsWithoutRef, type MouseEvent, type PointerEvent, type ReactElement } from 'react';
import type { TaskBoardSwimlane } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';

interface TaskBoardSwimlaneHeaderUIProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    swimlane?: TaskBoardSwimlane;
    itemCount?: number;
    taskCount?: number;
    isCollapsed?: boolean;
    toggleCollapse?: () => void;
}

const emptySwimlane: TaskBoardSwimlane = { id: '', label: '' };

function TaskBoardSwimlaneHeaderUIImpl(props: TaskBoardSwimlaneHeaderUIProps): ReactElement {
    const { swimlane = emptySwimlane, itemCount, taskCount, isCollapsed = false, toggleCollapse, className, ...attrs } = props;
    const count = itemCount ?? taskCount ?? 0;
    const stopPointer = (event: PointerEvent<HTMLButtonElement>) => event.stopPropagation();

    const toggle = (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        toggleCollapse?.();
    };

    return (
        <div {...attrs} className={classes('flex min-w-0 flex-1 select-none items-center gap-2', className)} data-collapsed={isCollapsed || undefined} data-part="swimlane-header-ui" data-scope="taskboard">
            <button
                aria-expanded={!isCollapsed}
                aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${swimlane.label} swimlane`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                disabled={!toggleCollapse}
                onClick={toggle}
                onPointerDown={stopPointer}
                type="button"
            >
                <span className={classes('shrink-0 transition-transform duration-200', isCollapsed && '-rotate-90')}>
                    <ChevronDownIcon aria-hidden="true" size={12} />
                </span>
            </button>
            <span className="flex-1 truncate text-sm font-semibold text-surface-700 dark:text-surface-300">{swimlane.label}</span>
            <span className="min-w-5 shrink-0 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{count}</span>
        </div>
    );
}

export const TaskBoardSwimlaneHeaderUI = memo(TaskBoardSwimlaneHeaderUIImpl) as typeof TaskBoardSwimlaneHeaderUIImpl;
