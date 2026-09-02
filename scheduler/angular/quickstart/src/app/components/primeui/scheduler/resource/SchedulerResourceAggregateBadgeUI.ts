import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_RESOURCE_AGGREGATE_BADGE_CONTEXT, type SchedulerResourceCapacityStatus } from '@primeui/angular-scheduler';
import { Badge } from 'primeng/badge';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-resource-aggregate-badge-ui',
    imports: [Badge],
    standalone: true,
    template: '<p-badge [class]="rootClasses()" [value]="computedCount()" [attr.data-capacity-status]="computedCapacityStatus()" />',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'contents', 'data-slot': 'scheduler-resource-aggregate-badge-ui' },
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
    readonly rootClasses = computed(() =>
        [
            'scheduler-resource-aggregate-badge-ui',
            this.computedHasConflict() && 'scheduler-resource-aggregate-badge-ui-conflict',
            this.computedCapacityFull() && 'scheduler-resource-aggregate-badge-ui-capacity-full',
            this.computedCapacityNear() && 'scheduler-resource-aggregate-badge-ui-capacity-near'
        ]
            .filter(Boolean)
            .join(' ')
    );
}
