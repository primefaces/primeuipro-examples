import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'p-scheduler-month-header-cell-ui',
    standalone: true,
    template: `
        @for (weekday of computedWeekdays(); track $index) {
            <span class="scheduler-month-header-cell-ui-item">{{ weekday }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'scheduler-month-header-cell-ui', 'data-slot': 'scheduler-month-header-cell-ui' },
    exportAs: 'pSchedulerMonthHeaderCellUI'
})
export class SchedulerMonthHeaderCellUI {
    readonly weekdays = input<string[] | undefined>(undefined);
    readonly computedWeekdays = computed(() => this.weekdays() ?? []);
}
