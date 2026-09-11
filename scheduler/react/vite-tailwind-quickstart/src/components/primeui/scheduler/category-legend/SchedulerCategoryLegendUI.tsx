'use client';

import { memo } from 'react';
import { useSchedulerCategoryLegendContext, type SchedulerCategoryLegendContextValue } from '@primeui/react-scheduler';
import { cx, mergeDefined } from '../utils/classes';
import type { DivProps, StyleVars } from '../resource/resourceUiUtils';

type CategoryCounts = Record<string | number, number> | Map<string | number, number>;
type SchedulerCategoryLegendUIProps = Omit<Partial<SchedulerCategoryLegendContextValue>, 'counts'> &
    DivProps & {
        counts?: CategoryCounts;
        showCounts?: boolean;
        clearLabel?: string;
    };

function getCategoryCount(counts: CategoryCounts | undefined, id: string | number): number {
    if (!counts) return 0;

    if (counts instanceof Map) return counts.get(id) ?? 0;

    return counts[id] ?? counts[String(id)] ?? 0;
}

export const SchedulerCategoryLegendUI = memo(function SchedulerCategoryLegendUI(props: SchedulerCategoryLegendUIProps) {
    const context = useSchedulerCategoryLegendContext({ optional: true });
    const {
        className,
        style,
        children,
        categories,
        activeCategoryIds,
        activeIds: activeIdsProp,
        counts,
        categoryHoverId,
        categoryFilterable,
        filterable,
        isFilterable,
        toggle,
        toggleCategory,
        isActive,
        setCategoryHover,
        clearCategoryHover,
        clear,
        clearCategoryFilter,
        showCounts = true,
        clearLabel = 'All',
        ...attrs
    } = props;
    const legend = mergeDefined<SchedulerCategoryLegendContextValue>(context ?? {}, {
        categories,
        activeCategoryIds,
        activeIds: activeIdsProp,
        counts: counts as Record<string | number, number> | undefined,
        categoryHoverId,
        categoryFilterable,
        filterable,
        isFilterable,
        toggle,
        toggleCategory,
        isActive,
        setCategoryHover,
        clearCategoryHover,
        clear,
        clearCategoryFilter
    });
    const activeIds = legend.activeIds ?? legend.activeCategoryIds ?? [];
    const isFiltering = activeIds.length > 0;
    const canToggle = legend.categoryFilterable !== false && legend.isFilterable !== false && legend.filterable !== false && Boolean(legend.toggleCategory ?? legend.toggle);
    const onClear = legend.clear ?? legend.clearCategoryFilter;

    return (
        <div
            {...attrs}
            className={cx('scheduler-category-legend-ui flex w-full min-w-0 flex-wrap items-center gap-2 px-3 py-2', className)}
            style={style}
            data-slot="scheduler-category-legend-ui"
            data-filterable={canToggle ? '' : undefined}
            data-filtering={isFiltering ? '' : undefined}
        >
            {children ?? (
                <>
                    {(legend.categories ?? []).map((category) => {
                        const active = legend.isActive ? legend.isActive(category.id) : !isFiltering || activeIds.includes(category.id);
                        const itemStyle: StyleVars = { '--scheduler-category-legend-ui-color': category.color };
                        const icon = category.icon;
                        const content = (
                            <>
                                {icon ? (
                                    <span className={cx('scheduler-category-legend-ui-icon shrink-0 text-[0.8rem] text-[var(--scheduler-category-legend-ui-color)]', icon)} aria-hidden="true" />
                                ) : (
                                    <span className={cx('scheduler-category-legend-ui-marker size-2.5 shrink-0 rounded-full bg-[var(--scheduler-category-legend-ui-color)]')} aria-hidden="true" />
                                )}
                                <span className={cx('scheduler-category-legend-ui-label min-w-0 truncate')}>{category.name}</span>
                                {showCounts && (
                                    <span className={cx('scheduler-category-legend-ui-count rounded-full bg-surface-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-surface-500 dark:bg-surface-800 dark:text-surface-400')}>
                                        {String(getCategoryCount((counts ?? legend.counts) as CategoryCounts | undefined, category.id))}
                                    </span>
                                )}
                            </>
                        );

                        return canToggle ? (
                            <button
                                key={category.id}
                                className={cx(
                                    'scheduler-category-legend-ui-item inline-flex max-w-full items-center gap-1.5 rounded-md border border-surface-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-surface-700 transition hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-70 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800',
                                    active && 'ring-2 ring-primary/20',
                                    isFiltering && !active && 'opacity-55'
                                )}
                                type="button"
                                style={itemStyle}
                                data-slot="scheduler-category-legend-ui-item"
                                data-selected={active ? '' : undefined}
                                data-hovered={legend.categoryHoverId === category.id ? '' : undefined}
                                aria-pressed={active}
                                onMouseEnter={() => legend.setCategoryHover?.(category.id)}
                                onMouseLeave={() => legend.clearCategoryHover?.()}
                                onClick={() => (legend.toggleCategory ?? legend.toggle)?.(category.id)}
                            >
                                {content}
                            </button>
                        ) : (
                            <span
                                key={category.id}
                                className={cx(
                                    'scheduler-category-legend-ui-item inline-flex max-w-full items-center gap-1.5 rounded-md border border-surface-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-surface-700 transition hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-70 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800',
                                    active && 'ring-2 ring-primary/20',
                                    isFiltering && !active && 'opacity-55'
                                )}
                                style={itemStyle}
                                data-slot="scheduler-category-legend-ui-item"
                                data-selected={active ? '' : undefined}
                                data-hovered={legend.categoryHoverId === category.id ? '' : undefined}
                                onMouseEnter={() => legend.setCategoryHover?.(category.id)}
                                onMouseLeave={() => legend.clearCategoryHover?.()}
                            >
                                {content}
                            </span>
                        );
                    })}
                    {onClear && isFiltering && (
                        <button
                            className={cx(
                                'scheduler-category-legend-ui-clear rounded-md px-2.5 py-1.5 text-xs font-semibold text-surface-500 transition hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-surface-0'
                            )}
                            type="button"
                            onClick={onClear}
                        >
                            {clearLabel}
                        </button>
                    )}
                </>
            )}
        </div>
    );
});
