import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'p-scheduler-month-header-cell-ui',
    standalone: true,
    template: `
        @for (weekday of computedWeekdays(); track $index) {
            <span class="min-w-0 truncate px-2 py-2 text-center text-xs font-semibold uppercase text-surface-500 dark:text-surface-400">{{ weekday }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'contents', 'data-slot': 'scheduler-month-header-cell-ui' },
    exportAs: 'pSchedulerMonthHeaderCellUI'
})
export class SchedulerMonthHeaderCellUI {
    readonly weekdays = input<string[] | undefined>(undefined);
    readonly computedWeekdays = computed(() => this.weekdays() ?? []);
}
