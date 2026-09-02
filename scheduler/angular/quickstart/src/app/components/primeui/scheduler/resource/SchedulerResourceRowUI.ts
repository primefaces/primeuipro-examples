import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_RESOURCE_GROUP_CONTEXT, SCHEDULER_RESOURCE_ROW_CONTEXT, type SchedulerResourceCapacityStatus, type FlattenedResource, type SchedulerResourceModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-resource-row-ui',
    standalone: true,
    template: `
        <span class="scheduler-resource-row-ui-marker" aria-hidden="true"></span>
        <span class="scheduler-resource-row-ui-title">{{ computedTitle() }}</span>
        @if (computedCapacityLabel()) {
            <span class="scheduler-resource-row-ui-capacity">{{ computedCapacityLabel() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-resource-row-ui-color]': 'computedColor()',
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
    readonly computedIsAggregated = computed(() => inputFallback(this.isAggregated(), this.context()?.isAggregated ?? false));
    readonly computedCapacityLabel = computed(() => inputFallback(this.capacityLabel(), this.context()?.capacityLabel ?? null));
    readonly computedCapacityStatus = computed(() => inputFallback(this.capacityStatus(), this.context()?.capacityStatus ?? null));
    readonly computedIsConstrained = computed(() => inputFallback(this.isConstrained(), this.context()?.isConstrained ?? false));
    readonly rootClasses = computed(() =>
        ['scheduler-resource-row-ui', this.computedHasChildren() && 'scheduler-resource-row-ui-parent', this.computedIsAggregated() && 'scheduler-resource-row-ui-aggregate', this.computedIsConstrained() && 'scheduler-resource-row-ui-constrained']
            .filter(Boolean)
            .join(' ')
    );
}
