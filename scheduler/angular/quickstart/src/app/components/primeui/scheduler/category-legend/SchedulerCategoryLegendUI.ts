import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_CATEGORY_LEGEND_CONTEXT, type SchedulerUtilityPartId, type EventCategory } from '@primeui/angular-scheduler';
import { Badge } from 'primeng/badge';
import { ButtonDirective } from 'primeng/button';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-category-legend-ui',
    imports: [Badge, ButtonDirective],
    standalone: true,
    template: `
        @for (category of computedCategories(); track category.id) {
            @if (canToggle()) {
                <button
                    pButton
                    type="button"
                    class="scheduler-category-legend-ui-item"
                    [text]="true"
                    [attr.data-slot]="'scheduler-category-legend-ui-item'"
                    [attr.data-selected]="isActive(category.id) ? '' : null"
                    [attr.data-hovered]="hoverId() === category.id ? '' : null"
                    [attr.aria-pressed]="isActive(category.id)"
                    [style.--scheduler-category-legend-ui-color]="category.color"
                    (mouseenter)="setHover(category.id)"
                    (mouseleave)="clearHover()"
                    (click)="toggle(category.id)"
                >
                    <span class="scheduler-category-legend-ui-marker" aria-hidden="true"></span>
                    <span class="scheduler-category-legend-ui-label">{{ category.name }}</span>
                    <p-badge class="scheduler-category-legend-ui-count" [value]="countFor(category.id)" />
                </button>
            } @else {
                <span
                    class="scheduler-category-legend-ui-item"
                    data-slot="scheduler-category-legend-ui-item"
                    [attr.data-selected]="isActive(category.id) ? '' : null"
                    [attr.data-hovered]="hoverId() === category.id ? '' : null"
                    [style.--scheduler-category-legend-ui-color]="category.color"
                    (mouseenter)="setHover(category.id)"
                    (mouseleave)="clearHover()"
                >
                    <span class="scheduler-category-legend-ui-marker" aria-hidden="true"></span>
                    <span class="scheduler-category-legend-ui-label">{{ category.name }}</span>
                    <p-badge class="scheduler-category-legend-ui-count" [value]="countFor(category.id)" />
                </span>
            }
        }
        @if (computedActiveIds().length && clearCallback()) {
            <button pButton type="button" class="scheduler-category-legend-ui-clear" [text]="true" (click)="clearCallback()!()">All</button>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-category-legend-ui',
        'data-slot': 'scheduler-category-legend-ui',
        '[attr.data-filterable]': 'canToggle() ? "" : null',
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
    readonly canToggle = computed(() => inputFallback(this.filterable(), this.context?.().categoryFilterable ?? this.context?.().isFilterable ?? false));
    readonly hoverId = computed(() => this.context?.().categoryHoverId ?? null);
    readonly clearCallback = computed(() => this.context?.().clear);

    countFor(id: SchedulerUtilityPartId): number {
        return this.computedCounts()[id] ?? 0;
    }

    isActive(id: SchedulerUtilityPartId): boolean {
        return this.context?.().isActive?.(id) ?? (this.computedActiveIds().length === 0 || this.computedActiveIds().includes(id));
    }

    toggle(id: SchedulerUtilityPartId): void {
        (this.context?.().toggleCategory ?? this.context?.().toggle)?.(id);
    }

    setHover(id: SchedulerUtilityPartId): void {
        this.context?.().setCategoryHover?.(id);
    }

    clearHover(): void {
        this.context?.().clearCategoryHover?.();
    }
}
