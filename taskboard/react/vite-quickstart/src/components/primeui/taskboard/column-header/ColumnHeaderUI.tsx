import { memo, type ComponentPropsWithoutRef, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode } from 'react';
import { Tag } from '@primereact/ui/tag';
import type { TaskBoardColumnHeaderRenderContext, TaskBoardColumnModel } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { columnBadges } from './columnPresentation';
import { Lock as LockIcon } from '@primeicons/react/lock';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { ChevronRight as ChevronRightIcon } from '@primeicons/react/chevron-right';

export type TaskBoardColumnHeaderMeta = ReactNode | ((context: Pick<TaskBoardColumnHeaderRenderContext, 'column' | 'isCollapsed' | 'itemCount'>) => ReactNode);

interface TaskBoardColumnHeaderUIProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    column?: TaskBoardColumnModel;
    itemCount?: number;
    taskCount?: number;
    isCollapsed?: boolean;
    toggleCollapse?: () => void;
    startDrag?: TaskBoardColumnHeaderRenderContext['startDrag'];
    collapsible?: boolean;
    reorderable?: boolean;
    showMetadata?: boolean;
    meta?: TaskBoardColumnHeaderMeta;
}

const emptyColumn: TaskBoardColumnModel = { id: '', label: '' };

function TaskBoardColumnHeaderUIImpl(props: TaskBoardColumnHeaderUIProps): ReactElement {
    const { column = emptyColumn, itemCount, taskCount, isCollapsed = false, toggleCollapse, startDrag: taskBoardStartDrag, collapsible = false, reorderable = false, showMetadata = true, meta, className, ...attrs } = props;
    const count = itemCount ?? taskCount ?? 0;
    const badges = columnBadges(column, count);
    const metaContext = { column, itemCount: count, isCollapsed };
    const customMeta = typeof meta === 'function' ? meta(metaContext) : meta;
    const stopPointer = (event: PointerEvent<HTMLButtonElement>) => event.stopPropagation();

    void taskBoardStartDrag;

    const toggle = (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        toggleCollapse?.();
    };

    return (
        <div
            {...attrs}
            className={classes('taskboard-column-header-content', isCollapsed && 'taskboard-column-header-content--collapsed', column.statusType && `taskboard-column-header-content--status-${column.statusType}`, className)}
            data-collapsed={isCollapsed || undefined}
            data-part="column-header-ui"
            data-reorderable={reorderable || undefined}
            data-scope="taskboard"
            data-status={column.statusType}
        >
            {!isCollapsed ? (
                <div className="taskboard-column-header-left">
                    <span className="taskboard-column-header-title">{column.label}</span>
                    {column.locked ? (
                        <span aria-label="Locked column" className="taskboard-column-header-lock" role="img" title="Locked column">
                            <LockIcon aria-hidden="true" size={12} />
                        </span>
                    ) : null}
                    <Tag rounded severity="secondary">
                        {String(count)}
                    </Tag>
                    {(showMetadata && badges.length) || customMeta ? (
                        <div aria-label="Column metadata" className="taskboard-column-header-meta-group">
                            {showMetadata
                                ? badges.map((badge) => (
                                      <span className={`taskboard-column-header-meta taskboard-column-header-meta--${badge.tone}`} data-tone={badge.tone} key={badge.key} title={badge.title}>
                                          {badge.label}
                                      </span>
                                  ))
                                : null}
                            {customMeta}
                        </div>
                    ) : null}
                </div>
            ) : null}
            {collapsible || isCollapsed ? (
                <button
                    aria-expanded={!isCollapsed}
                    aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${column.label} column`}
                    className="taskboard-column-header-collapse-toggle"
                    disabled={!collapsible || !toggleCollapse}
                    onClick={toggle}
                    onPointerDown={stopPointer}
                    type="button"
                >
                    <span className="taskboard-column-header-chevron">{isCollapsed ? <ChevronRightIcon aria-hidden="true" size={12} /> : <ChevronDownIcon aria-hidden="true" size={12} />}</span>
                </button>
            ) : null}
        </div>
    );
}

export const TaskBoardColumnHeaderUI = memo(TaskBoardColumnHeaderUIImpl) as typeof TaskBoardColumnHeaderUIImpl;
