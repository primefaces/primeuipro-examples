import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_AGENDA_DATE_HEADER_CONTEXT } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-agenda-date-header-ui',
    standalone: true,
    template: `
        <div class="min-w-0 flex-1">
            <span class="block truncate text-xs font-bold uppercase text-surface-500 dark:text-surface-400" [class.text-primary]="computedIsToday()">{{ computedDayName() }}</span>
            <span class="block truncate text-sm font-semibold">{{ computedFormattedDate() }}</span>
        </div>
        <span class="inline-flex min-w-7 items-center justify-center rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-xs font-bold text-surface-800 dark:text-surface-100">{{ computedEventCountText() }}</span>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'sticky top-0 z-10 flex min-w-0 items-center gap-3 border-b border-surface-200 bg-white px-4 py-3 text-surface-950 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0',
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
