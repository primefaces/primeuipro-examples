import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { PIcon } from '@primeicons/angular/p-icon';
import { SCHEDULER_CATEGORY_LEGEND_CONTEXT, type SchedulerUtilityPartId, type EventCategory } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-category-legend-ui',
    imports: [PIcon],
    standalone: true,
    template: `
        @for (category of computedCategories(); track category.id) {
            <button
                class="inline-flex max-w-full items-center gap-1.5 rounded-md border border-surface-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-surface-700 transition hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-70 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800"
                [class]="categoryStateClass(category.id)"
                type="button"
                data-slot="scheduler-category-legend-ui-item"
                [attr.data-selected]="isActive(category.id) ? '' : null"
                [attr.data-hovered]="hoverId() === category.id ? '' : null"
                [attr.data-disabled]="!computedFilterable() ? '' : null"
                [attr.aria-pressed]="computedFilterable() ? isActive(category.id) : null"
                [disabled]="!computedFilterable()"
                (mouseenter)="setHover(category.id)"
                (mouseleave)="clearHover()"
                (click)="toggle(category.id)"
            >
                @if (category.icon) {
                    <svg pIcon [pIcon]="category.icon" class="size-3 shrink-0" [style.color]="category.color" aria-hidden="true"></svg>
                } @else {
                    <span class="size-2.5 shrink-0 rounded-full" [style.background-color]="category.color" aria-hidden="true"></span>
                }
                <span class="min-w-0 truncate">{{ category.name }}</span>
                <span class="rounded-full bg-surface-100 px-1.5 py-0.5 text-[0.68rem] font-bold text-surface-500 dark:bg-surface-800 dark:text-surface-400">{{ countFor(category.id) }}</span>
            </button>
        }
        @if (computedActiveIds().length && clearCallback()) {
            <button
                class="rounded-md px-2.5 py-1.5 text-xs font-semibold text-surface-500 transition hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-surface-0"
                type="button"
                (click)="clearCallback()!()"
            >
                All
            </button>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'flex w-full min-w-0 flex-wrap items-center gap-2 px-3 py-2',
        'data-slot': 'scheduler-category-legend-ui',
        '[attr.data-filterable]': 'computedFilterable() ? "" : null',
        '[attr.data-filtering]': 'computedActiveIds().length ? "" : null'
    },
    exportAs: 'pSchedulerCategoryLegendUI'
})
export class SchedulerCategoryLegendUI {
    private readonly context = inject(SCHEDULER_CATEGORY_LEGEND_CONTEXT, { optional: true });
    readonly categories = input<EventCategory[] | undefined>(undefined);
    readonly counts = input<Record<SchedulerUtilityPartId, number> | undefined>(undefined);
    readonly activeIds = input<SchedulerUtilityPartId[] | undefined>(undefined);
    readonly filterable = input<boolean | undefined>(undefined);
    readonly computedCategories = computed(() => inputFallback(this.categories(), this.context?.().categories ?? []));
    readonly computedCounts = computed(() => inputFallback(this.counts(), this.context?.().counts ?? {}));
    readonly computedActiveIds = computed(() => inputFallback(this.activeIds(), this.context?.().activeIds ?? []));
    readonly computedFilterable = computed(() => {
        const callback = this.context?.().toggleCategory ?? this.context?.().toggle;
        const contextual = this.context?.().categoryFilterable !== false && this.context?.().isFilterable !== false && Boolean(callback);

        return inputFallback(this.filterable(), contextual) && Boolean(callback);
    });
    readonly hoverId = computed(() => this.context?.().categoryHoverId ?? null);
    readonly clearCallback = computed(() => this.context?.().clear);
    countFor(id: SchedulerUtilityPartId): number {
        return this.computedCounts()[id] ?? 0;
    }
    isActive(id: SchedulerUtilityPartId): boolean {
        return this.context?.().isActive?.(id) ?? (this.computedActiveIds().length === 0 || this.computedActiveIds().includes(id));
    }
    categoryStateClass(id: SchedulerUtilityPartId): string {
        return [this.isActive(id) && 'ring-2 ring-primary/20', this.computedActiveIds().length > 0 && !this.isActive(id) && 'opacity-55'].filter(Boolean).join(' ');
    }
    toggle(id: SchedulerUtilityPartId): void {
        if (this.computedFilterable()) (this.context?.().toggleCategory ?? this.context?.().toggle)?.(id);
    }
    setHover(id: SchedulerUtilityPartId): void {
        this.context?.().setCategoryHover?.(id);
    }
    clearHover(): void {
        this.context?.().clearCategoryHover?.();
    }
}
