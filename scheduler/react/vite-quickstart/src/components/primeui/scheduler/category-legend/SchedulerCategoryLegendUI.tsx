'use client';

import { memo } from 'react';
import { Badge } from '@primereact/ui/badge';
import { Button } from '@primereact/ui/button';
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
        <div {...attrs} className={cx('scheduler-category-legend-ui', className)} style={style} data-slot="scheduler-category-legend-ui" data-filterable={canToggle ? '' : undefined} data-filtering={isFiltering ? '' : undefined}>
            {children ?? (
                <>
                    {(legend.categories ?? []).map((category) => {
                        const active = legend.isActive ? legend.isActive(category.id) : !isFiltering || activeIds.includes(category.id);
                        const itemStyle: StyleVars = { '--scheduler-category-legend-ui-color': category.color };
                        const icon = category.icon;
                        const content = (
                            <>
                                {icon ? <span className={cx('scheduler-category-legend-ui-icon', icon)} aria-hidden="true" /> : <span className="scheduler-category-legend-ui-marker" aria-hidden="true" />}
                                <span className="scheduler-category-legend-ui-label">{category.name}</span>
                                {showCounts && <Badge className="scheduler-category-legend-ui-count">{String(getCategoryCount((counts ?? legend.counts) as CategoryCounts | undefined, category.id))}</Badge>}
                            </>
                        );

                        return canToggle ? (
                            <Button
                                key={category.id}
                                className="scheduler-category-legend-ui-item"
                                type="button"
                                variant="text"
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
                            </Button>
                        ) : (
                            <span
                                key={category.id}
                                className="scheduler-category-legend-ui-item"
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
                        <Button className="scheduler-category-legend-ui-clear" type="button" variant="text" onClick={onClear}>
                            {clearLabel}
                        </Button>
                    )}
                </>
            )}
        </div>
    );
});
