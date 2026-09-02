import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import {
    SCHEDULER_RESOURCE_AGGREGATE_BADGE_CONTEXT,
    SCHEDULER_RESOURCE_COLUMN_HEADER_CONTEXT,
    SCHEDULER_RESOURCE_GROUP_CONTEXT,
    SCHEDULER_RESOURCE_HEADER_CONTEXT,
    SCHEDULER_RESOURCE_ROW_CONTEXT,
    type SchedulerResourceCapacityStatus,
    type FlattenedResource,
    type SchedulerResourceModel
} from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-resource-header-ui',
    standalone: true,
    template: '<span class="truncate">{{ computedContent() }}</span>',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'inline-flex h-full w-full min-w-0 items-center justify-center text-center text-sm font-bold text-surface-800 dark:text-surface-100', 'data-slot': 'scheduler-resource-header-ui' },
    exportAs: 'pSchedulerResourceHeaderUI'
})
export class SchedulerResourceHeaderUI {
    private readonly context = inject(SCHEDULER_RESOURCE_HEADER_CONTEXT, { optional: true });
    readonly content = input<string | undefined>(undefined);
    readonly computedContent = computed(() => inputFallback(this.content(), this.context?.().content ?? ''));
}

@Component({
    selector: 'p-scheduler-resource-row-ui',
    standalone: true,
    template: `
        <span class="size-2 shrink-0 rounded-full" [style.background-color]="computedColor()" aria-hidden="true"></span>
        <span class="min-w-0 truncate">{{ computedTitle() }}</span>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'inline-flex max-w-full min-w-0 items-center gap-1.5 text-sm text-surface-800 dark:text-surface-100',
        '[class]': 'rowStateClass()',
        'data-slot': 'scheduler-resource-row-ui',
        '[attr.data-depth]': 'computedDepth()',
        '[attr.data-expanded]': 'computedHasChildren() ? computedExpanded() : null',
        '[attr.data-capacity-status]': 'computedCapacityStatus()'
    },
    exportAs: 'pSchedulerResourceRowUI'
})
export class SchedulerResourceRowUI {
    private readonly rowContext = inject(SCHEDULER_RESOURCE_ROW_CONTEXT, { optional: true });
    private readonly groupContext = inject(SCHEDULER_RESOURCE_GROUP_CONTEXT, { optional: true });
    private readonly context = computed(() => this.groupContext?.() ?? this.rowContext?.());
    readonly resource = input<SchedulerResourceModel | FlattenedResource | undefined>(undefined);
    readonly title = input<string | undefined>(undefined);
    readonly color = input<string | undefined>(undefined);
    readonly depth = input<number | undefined>(undefined);
    readonly expanded = input<boolean | undefined>(undefined);
    readonly hasChildren = input<boolean | undefined>(undefined);
    readonly isAggregated = input<boolean | undefined>(undefined);
    readonly capacityLabel = input<string | null | undefined>(undefined);
    readonly capacityStatus = input<SchedulerResourceCapacityStatus | undefined>(undefined);
    readonly isConstrained = input<boolean | undefined>(undefined);
    readonly computedResource = computed(() => inputFallback(this.resource(), this.context()?.resource));
    readonly computedTitle = computed(() => inputFallback(this.title(), this.context()?.title ?? this.computedResource()?.title ?? ''));
    readonly computedColor = computed(() => inputFallback(this.color(), this.context()?.color ?? 'var(--p-primary-color)'));
    readonly computedDepth = computed(() => inputFallback(this.depth(), this.context()?.depth ?? 0));
    readonly computedExpanded = computed(() => inputFallback(this.expanded(), this.context()?.expanded ?? this.context()?.isExpanded ?? false));
    readonly computedHasChildren = computed(() => inputFallback(this.hasChildren(), this.context()?.hasChildren ?? false));
    readonly computedCapacityLabel = computed(() => inputFallback(this.capacityLabel(), this.context()?.capacityLabel ?? null));
    readonly computedCapacityStatus = computed(() => inputFallback(this.capacityStatus(), this.context()?.capacityStatus ?? null));
    readonly computedIsConstrained = computed(() => inputFallback(this.isConstrained(), this.context()?.isConstrained ?? false));
    readonly computedIsAggregated = computed(() => inputFallback(this.isAggregated(), this.context()?.isAggregated ?? false));
    readonly rowStateClass = computed(() => [this.computedHasChildren() && 'font-bold', this.computedIsAggregated() && 'text-primary', this.computedIsConstrained() && 'text-red-600 dark:text-red-300'].filter(Boolean).join(' '));
}

@Component({
    selector: 'p-scheduler-resource-column-header-ui',
    standalone: true,
    template: `
        @if (computedIsLeaf()) {
            <span class="size-2 shrink-0 rounded-full ring-4 ring-primary/10" [style.background-color]="computedColor()" aria-hidden="true"></span>
        }
        <span class="min-w-0 truncate font-semibold">{{ computedTitle() }}</span>
        @if (showMeta()) {
            <span class="hidden shrink-0 items-center gap-1 text-xs font-semibold text-surface-500 dark:text-surface-400 sm:inline-flex">
                @if (eventCountLabel()) {
                    <span>{{ eventCountLabel() }}</span>
                }
                @if (computedCapacityLabel()) {
                    <span>{{ computedCapacityLabel() }}</span>
                }
            </span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'inline-flex max-w-full min-w-0 items-center justify-center gap-1.5 px-2 text-center text-sm text-surface-800 dark:text-surface-100',
        '[class]': 'columnStateClass()',
        'data-slot': 'scheduler-resource-column-header-ui',
        '[attr.data-colspan]': 'computedColspan()',
        '[attr.data-capacity-status]': 'computedCapacityStatus()'
    },
    exportAs: 'pSchedulerResourceColumnHeaderUI'
})
export class SchedulerResourceColumnHeaderUI {
    private readonly context = inject(SCHEDULER_RESOURCE_COLUMN_HEADER_CONTEXT, { optional: true });
    readonly resource = input<SchedulerResourceModel | FlattenedResource | undefined>(undefined);
    readonly title = input<string | undefined>(undefined);
    readonly color = input<string | undefined>(undefined);
    readonly colspan = input<number | undefined>(undefined);
    readonly isLeaf = input<boolean | undefined>(undefined);
    readonly eventCount = input<number | undefined>(undefined);
    readonly capacityLabel = input<string | null | undefined>(undefined);
    readonly capacityStatus = input<SchedulerResourceCapacityStatus | undefined>(undefined);
    readonly isConstrained = input<boolean | undefined>(undefined);
    readonly computedResource = computed(() => inputFallback(this.resource(), this.context?.().resource));
    readonly computedTitle = computed(() => inputFallback(this.title(), this.context?.().title ?? this.computedResource()?.title ?? ''));
    readonly computedColor = computed(() => inputFallback(this.color(), this.context?.().color ?? this.computedResource()?.eventColor ?? 'var(--p-primary-color)'));
    readonly computedColspan = computed(() => inputFallback(this.colspan(), this.context?.().colspan ?? 1));
    readonly computedIsLeaf = computed(() => inputFallback(this.isLeaf(), this.context?.().isLeaf ?? true));
    readonly computedEventCount = computed(() => inputFallback(this.eventCount(), this.context?.().eventCount ?? 0));
    readonly computedCapacityLabel = computed(() => inputFallback(this.capacityLabel(), this.context?.().capacityLabel ?? null));
    readonly computedCapacityStatus = computed(() => inputFallback(this.capacityStatus(), this.context?.().capacityStatus ?? null));
    readonly computedIsConstrained = computed(() => inputFallback(this.isConstrained(), this.context?.().isConstrained ?? false));
    readonly eventCountLabel = computed(() => (this.computedEventCount() ? `${this.computedEventCount()} ${this.computedEventCount() === 1 ? 'event' : 'events'}` : null));
    readonly showMeta = computed(() => Boolean(this.eventCountLabel() || this.computedCapacityLabel()));
    readonly columnStateClass = computed(() => [!this.computedIsLeaf() && 'font-bold', this.computedIsConstrained() && 'text-red-600 dark:text-red-300'].filter(Boolean).join(' '));
}

@Component({
    selector: 'p-scheduler-resource-aggregate-badge-ui',
    standalone: true,
    template: '{{ computedCount() }}',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'inline-flex min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 py-0.5 text-xs font-bold text-primary',
        '[class]': 'badgeStateClass()',
        'data-slot': 'scheduler-resource-aggregate-badge-ui',
        '[attr.data-capacity-status]': 'computedCapacityStatus()'
    },
    exportAs: 'pSchedulerResourceAggregateBadgeUI'
})
export class SchedulerResourceAggregateBadgeUI {
    private readonly context = inject(SCHEDULER_RESOURCE_AGGREGATE_BADGE_CONTEXT, { optional: true });
    readonly count = input<number | undefined>(undefined);
    readonly hasConflict = input<boolean | undefined>(undefined);
    readonly capacityFull = input<boolean | undefined>(undefined);
    readonly capacityNear = input<boolean | undefined>(undefined);
    readonly capacityStatus = input<SchedulerResourceCapacityStatus | undefined>(undefined);
    readonly computedCount = computed(() => inputFallback(this.count(), this.context?.().count ?? 0));
    readonly computedHasConflict = computed(() => inputFallback(this.hasConflict(), this.context?.().hasConflict ?? false));
    readonly computedCapacityFull = computed(() => inputFallback(this.capacityFull(), this.context?.().capacityFull ?? false));
    readonly computedCapacityNear = computed(() => inputFallback(this.capacityNear(), this.context?.().capacityNear ?? false));
    readonly computedCapacityStatus = computed(() => inputFallback(this.capacityStatus(), this.context?.().capacityStatus ?? null));
    readonly badgeStateClass = computed(() => {
        if (this.computedCapacityFull()) return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300';

        if (this.computedCapacityNear()) return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300';

        if (this.computedHasConflict()) return 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300';

        return '';
    });
}
