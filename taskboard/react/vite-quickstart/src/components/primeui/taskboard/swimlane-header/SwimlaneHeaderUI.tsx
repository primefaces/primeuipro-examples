import { memo, type ComponentPropsWithoutRef, type MouseEvent, type PointerEvent, type ReactElement } from 'react';
import { Tag } from '@primereact/ui/tag';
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
        <div {...attrs} className={classes('taskboard-swimlane-header-content', className)} data-collapsed={isCollapsed || undefined} data-part="swimlane-header-ui" data-scope="taskboard">
            <button
                aria-expanded={!isCollapsed}
                aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${swimlane.label} swimlane`}
                className="taskboard-swimlane-header-collapse-toggle"
                disabled={!toggleCollapse}
                onClick={toggle}
                onPointerDown={stopPointer}
                type="button"
            >
                <span className={classes('taskboard-swimlane-header-chevron', isCollapsed && 'taskboard-swimlane-header-chevron-collapsed')}>
                    <ChevronDownIcon aria-hidden="true" size={12} />
                </span>
            </button>
            <span className="taskboard-swimlane-header-title">{swimlane.label}</span>
            <Tag rounded severity="secondary">
                {String(count)}
            </Tag>
        </div>
    );
}

export const TaskBoardSwimlaneHeaderUI = memo(TaskBoardSwimlaneHeaderUIImpl) as typeof TaskBoardSwimlaneHeaderUIImpl;
