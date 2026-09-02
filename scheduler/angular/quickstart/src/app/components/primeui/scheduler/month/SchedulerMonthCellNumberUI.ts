import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'p-scheduler-month-cell-number-ui',
    standalone: true,
    template: '{{ displayNumber() }}',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        'data-slot': 'scheduler-month-cell-number-ui',
        '[attr.data-today]': 'computedIsToday() ? "" : null',
        '[attr.data-other-month]': 'computedIsOtherMonth() ? "" : null',
        '[attr.data-event-count]': 'computedEventCount()'
    },
    exportAs: 'pSchedulerMonthCellNumberUI'
})
export class SchedulerMonthCellNumberUI {
    readonly dayNumber = input<number | undefined>(undefined);
    readonly dayNumberLabel = input<string | undefined>(undefined);
    readonly isToday = input<boolean | undefined>(undefined);
    readonly isOtherMonth = input<boolean | undefined>(undefined);
    readonly eventCount = input<number | undefined>(undefined);
    readonly displayNumber = computed(() => this.dayNumberLabel() ?? this.dayNumber() ?? '');
    readonly computedIsToday = computed(() => this.isToday() ?? false);
    readonly computedIsOtherMonth = computed(() => this.isOtherMonth() ?? false);
    readonly computedEventCount = computed(() => this.eventCount());
    readonly rootClasses = computed(() => ['scheduler-month-cell-number-ui', this.computedIsToday() && 'scheduler-month-cell-number-ui-today', this.computedIsOtherMonth() && 'scheduler-month-cell-number-ui-other-month'].filter(Boolean).join(' '));
}
