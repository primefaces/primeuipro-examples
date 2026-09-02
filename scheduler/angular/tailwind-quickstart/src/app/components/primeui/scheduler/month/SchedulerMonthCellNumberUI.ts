import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'p-scheduler-month-cell-number-ui',
    standalone: true,
    template: '{{ displayNumber() }}',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'mb-1 inline-flex size-8 items-center justify-center rounded-full text-sm text-surface-900 dark:text-surface-100',
        '[class]': 'cellStateClass()',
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
    readonly cellStateClass = computed(() =>
        [this.computedIsToday() && 'bg-primary/10 text-primary ring-1 ring-primary/20 dark:bg-primary/20 dark:text-primary-300 dark:ring-primary/30', this.computedIsOtherMonth() && !this.computedIsToday() && 'text-surface-400 dark:text-surface-500']
            .filter(Boolean)
            .join(' ')
    );
}
