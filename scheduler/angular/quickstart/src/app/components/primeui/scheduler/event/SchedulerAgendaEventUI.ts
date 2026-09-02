import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-agenda-event-ui',
    standalone: true,
    template: `
        <span class="scheduler-agenda-event-ui-marker" aria-hidden="true"></span>
        <span class="scheduler-agenda-event-ui-title">{{ computedEvent()?.title }}</span>
        @if (computedTimeText()) {
            <span class="scheduler-agenda-event-ui-time">{{ computedTimeText() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-agenda-event-ui-accent]': 'accent()',
        '[style.--scheduler-agenda-event-ui-color]': 'textColor()',
        '[style.--scheduler-agenda-event-ui-time-color]': 'timeTextColor()',
        'data-slot': 'scheduler-agenda-event-ui'
    },
    exportAs: 'pSchedulerAgendaEventUI'
})
export class SchedulerAgendaEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly isSelected = input<boolean | undefined>(undefined);
    readonly isDragging = input<boolean | undefined>(undefined);
    readonly timeText = input<string | undefined>(undefined);
    readonly accentColor = input<string | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event));
    readonly computedIsSelected = computed(() => inputFallback(this.isSelected(), this.context?.().isSelected ?? false));
    readonly computedIsDragging = computed(() => inputFallback(this.isDragging(), this.context?.().isDragging ?? false));
    readonly computedTimeText = computed(() => inputFallback(this.timeText(), this.context?.().timeText ?? this.context?.().formattedTime ?? ''));
    readonly accent = computed(() => inputFallback(this.accentColor(), this.context?.().accentColor ?? this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)'));
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly textColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-color)');
    readonly timeTextColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-muted-color)');
    readonly rootClasses = computed(() => ['scheduler-agenda-event-ui', this.computedIsSelected() && 'scheduler-agenda-event-ui-selected', this.computedIsDragging() && 'scheduler-agenda-event-ui-dragging'].filter(Boolean).join(' '));
}
