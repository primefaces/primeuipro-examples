import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_AGENDA_DATE_HEADER_CONTEXT } from '@primeui/angular-scheduler';
import { Badge } from 'primeng/badge';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-agenda-date-header-ui',
    imports: [Badge],
    standalone: true,
    template: `
        <div class="scheduler-agenda-date-header-ui-main">
            <span class="scheduler-agenda-date-header-ui-day">{{ computedDayName() }}</span>
            <span class="scheduler-agenda-date-header-ui-date">{{ computedFormattedDate() }}</span>
        </div>
        <p-badge class="scheduler-agenda-date-header-ui-count" [value]="computedEventCountText()" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-agenda-date-header-ui',
        'data-slot': 'scheduler-agenda-date-header-ui',
        '[attr.data-today]': 'computedIsToday() ? "" : null',
        '[attr.data-event-count]': 'computedEventCount()'
    },
    exportAs: 'pSchedulerAgendaDateHeaderUI'
})
export class SchedulerAgendaDateHeaderUI {
    private readonly context = inject(SCHEDULER_AGENDA_DATE_HEADER_CONTEXT, { optional: true });
    readonly dayName = input<string | undefined>(undefined);
    readonly formattedDate = input<string | undefined>(undefined);
    readonly isToday = input<boolean | undefined>(undefined);
    readonly eventCount = input<number | undefined>(undefined);
    readonly eventCountText = input<string | undefined>(undefined);
    readonly computedDayName = computed(() => inputFallback(this.dayName(), this.context?.().dayName ?? ''));
    readonly computedFormattedDate = computed(() => inputFallback(this.formattedDate(), this.context?.().formattedDate ?? ''));
    readonly computedIsToday = computed(() => inputFallback(this.isToday(), this.context?.().isToday ?? false));
    readonly computedEventCount = computed(() => inputFallback(this.eventCount(), this.context?.().eventCount ?? 0));
    readonly computedEventCountText = computed(() => inputFallback(this.eventCountText(), this.context?.().eventCountText ?? String(this.computedEventCount())));
}
