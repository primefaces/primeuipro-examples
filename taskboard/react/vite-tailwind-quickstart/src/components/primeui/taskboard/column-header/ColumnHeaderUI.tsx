import { memo, type ComponentPropsWithoutRef, type MouseEvent, type PointerEvent, type ReactElement, type ReactNode } from 'react';
import type { TaskBoardColumnHeaderRenderContext, TaskBoardColumnModel } from '@primeui/react-taskboard';
import { classes } from '../utils/classes';
import { columnBadges, type HeaderBadge } from './columnPresentation';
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
const badgeClasses: Record<HeaderBadge['tone'], string> = {
    neutral: 'border-surface-200 bg-surface-100 text-surface-600 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-300',
    warning: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
    danger: 'border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200',
    info: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200'
};

function TaskBoardColumnHeaderUIImpl(props: TaskBoardColumnHeaderUIProps): ReactElement {
    const { column = emptyColumn, itemCount, taskCount, isCollapsed = false, toggleCollapse, startDrag: taskBoardStartDrag, collapsible = false, reorderable = false, showMetadata = true, meta, className, ...attrs } = props;
    const count = itemCount ?? taskCount ?? 0;
    const badges = columnBadges(column, count);
    const customMeta = typeof meta === 'function' ? meta({ column, itemCount: count, isCollapsed }) : meta;
    const stopPointer = (event: PointerEvent<HTMLButtonElement>) => event.stopPropagation();

    void taskBoardStartDrag;

    const toggle = (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        toggleCollapse?.();
    };

    if (isCollapsed) {
        return (
            <div
                {...attrs}
                className={classes('flex min-h-[var(--p-taskboard-column-header-min-height)] select-none items-center justify-center', className)}
                data-collapsed="true"
                data-part="column-header-ui"
                data-reorderable={reorderable || undefined}
                data-scope="taskboard"
                data-status={column.statusType}
            >
                <button
                    aria-expanded="false"
                    aria-label={`Expand ${column.label} column`}
                    className="inline-flex min-h-[var(--p-taskboard-column-header-min-height)] w-full items-center justify-center border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                    disabled={!collapsible || !toggleCollapse}
                    onClick={toggle}
                    onPointerDown={stopPointer}
                    type="button"
                >
                    <ChevronRightIcon aria-hidden="true" size={12} />
                </button>
            </div>
        );
    }

    return (
        <div
            {...attrs}
            className={classes('flex min-h-[var(--p-taskboard-column-header-min-height)] min-w-0 flex-1 select-none items-center justify-between gap-2', className)}
            data-part="column-header-ui"
            data-reorderable={reorderable || undefined}
            data-scope="taskboard"
            data-status={column.statusType}
        >
            <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="truncate text-sm font-semibold text-surface-700 dark:text-surface-300">{column.label}</span>
                {column.locked ? (
                    <span aria-label="Locked column" className="inline-flex size-4 shrink-0 items-center justify-center text-surface-400 dark:text-surface-500" role="img" title="Locked column">
                        <LockIcon aria-hidden="true" size={12} />
                    </span>
                ) : null}
                <span className="min-w-5 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{count}</span>
                {(showMetadata && badges.length) || customMeta ? (
                    <div aria-label="Column metadata" className="flex min-w-0 shrink-0 items-center gap-1 overflow-visible">
                        {showMetadata
                            ? badges.map((badge) => (
                                  <span
                                      className={classes('inline-flex shrink-0 items-center rounded-full border px-1.5 py-0.5 text-[0.625rem] leading-none font-bold', badgeClasses[badge.tone])}
                                      data-tone={badge.tone}
                                      key={badge.key}
                                      title={badge.title}
                                  >
                                      {badge.label}
                                  </span>
                              ))
                            : null}
                        {customMeta}
                    </div>
                ) : null}
            </div>
            {collapsible ? (
                <button
                    aria-expanded="true"
                    aria-label={`Collapse ${column.label} column`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                    disabled={!toggleCollapse}
                    onClick={toggle}
                    onPointerDown={stopPointer}
                    type="button"
                >
                    <ChevronDownIcon aria-hidden="true" size={12} />
                </button>
            ) : null}
        </div>
    );
}

export const TaskBoardColumnHeaderUI = memo(TaskBoardColumnHeaderUIImpl) as typeof TaskBoardColumnHeaderUIImpl;
