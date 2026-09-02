import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { SchedulerAgendaEventUI } from './SchedulerAgendaEventUI';
import { SchedulerAllDayEventUI } from './SchedulerAllDayEventUI';
import { SchedulerMonthEventUI } from './SchedulerMonthEventUI';
import { SchedulerTimeGridEventUI } from './SchedulerTimeGridEventUI';
import { SchedulerTimelineEventUI } from './SchedulerTimelineEventUI';

@Component({
    selector: 'p-scheduler-event-ui',
    imports: [SchedulerAgendaEventUI, SchedulerAllDayEventUI, SchedulerMonthEventUI, SchedulerTimeGridEventUI, SchedulerTimelineEventUI],
    standalone: true,
    template: `
        @switch (resolvedVariant()) {
            @case ('all-day') {
                <p-scheduler-all-day-event-ui [event]="computedEvent()" />
            }
            @case ('month') {
                <p-scheduler-month-event-ui [event]="computedEvent()" />
            }
            @case ('timeline') {
                <p-scheduler-timeline-event-ui [event]="computedEvent()" />
            }
            @case ('timeline-year') {
                <p-scheduler-timeline-event-ui [event]="computedEvent()" variant="timeline-year" />
            }
            @case ('agenda') {
                <p-scheduler-agenda-event-ui [event]="computedEvent()" />
            }
            @default {
                <p-scheduler-time-grid-event-ui [event]="computedEvent()" />
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'contents', 'data-slot': 'scheduler-event-ui' },
    exportAs: 'pSchedulerEventUI'
})
export class SchedulerEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly variant = input<string | undefined>(undefined);
    readonly computedEvent = computed(() => (this.event() === undefined ? this.context?.().event : this.event()));
    readonly resolvedVariant = computed(() => this.variant() ?? (this.context?.().surface === 'time-grid' ? this.context?.().variant : this.context?.().surface) ?? (this.computedEvent()?.allDay ? 'all-day' : 'timed'));
}
