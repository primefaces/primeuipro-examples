import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_RESOURCE_COLUMN_HEADER_CONTEXT, type SchedulerResourceCapacityStatus, type FlattenedResource, type SchedulerResourceModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-resource-column-header-ui',
    standalone: true,
    template: `
        <span class="scheduler-resource-column-header-ui-marker" aria-hidden="true"></span>
        <span class="scheduler-resource-column-header-ui-body">
            <span class="scheduler-resource-column-header-ui-title">{{ computedTitle() }}</span>
            @if (eventCountLabel() || computedCapacityLabel()) {
                <span class="scheduler-resource-column-header-ui-meta">
                    @if (eventCountLabel()) {
                        <span class="scheduler-resource-column-header-ui-meta-item">{{ eventCountLabel() }}</span>
                    }
                    @if (computedCapacityLabel()) {
                        <span class="scheduler-resource-column-header-ui-meta-item">{{ computedCapacityLabel() }}</span>
                    }
                </span>
            }
        </span>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-resource-column-header-ui-color]': 'computedColor()',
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
    readonly rootClasses = computed(() =>
        ['scheduler-resource-column-header-ui', !this.computedIsLeaf() && 'scheduler-resource-column-header-ui-parent', this.computedIsConstrained() && 'scheduler-resource-column-header-ui-constrained'].filter(Boolean).join(' ')
    );
}
