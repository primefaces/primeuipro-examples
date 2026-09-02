import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-all-day-event-ui',
    standalone: true,
    template: `
        <span class="scheduler-all-day-event-ui-marker" aria-hidden="true"></span>
        <span class="scheduler-all-day-event-ui-title">{{ computedEvent()?.title }}</span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="scheduler-all-day-event-ui-badge" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-all-day-event-ui-accent]': 'accent()',
        '[style.--scheduler-all-day-event-ui-color]': 'textColor()',
        'data-slot': 'scheduler-all-day-event-ui'
    },
    exportAs: 'pSchedulerAllDayEventUI'
})
export class SchedulerAllDayEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly density = input<string | undefined>(undefined);
    readonly isSelected = input<boolean | undefined>(undefined);
    readonly isDragging = input<boolean | undefined>(undefined);
    readonly isMultiDrag = input<boolean | undefined>(undefined);
    readonly selectedCount = input<number | undefined>(undefined);
    readonly accentColor = input<string | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event));
    readonly computedDensity = computed(() => inputFallback(this.density(), this.context?.().density));
    readonly computedIsSelected = computed(() => inputFallback(this.isSelected(), this.context?.().isSelected ?? false));
    readonly computedIsDragging = computed(() => inputFallback(this.isDragging(), this.context?.().isDragging ?? false));
    readonly computedIsMultiDrag = computed(() => inputFallback(this.isMultiDrag(), this.context?.().isMultiDrag ?? false));
    readonly computedSelectedCount = computed(() => inputFallback(this.selectedCount(), this.context?.().selectedCount ?? 0));
    readonly accent = computed(() => inputFallback(this.accentColor(), this.context?.().accentColor ?? this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)'));
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly textColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-color)');
    readonly rootClasses = computed(() =>
        [
            'scheduler-all-day-event-ui',
            this.computedDensity() && `scheduler-all-day-event-ui--density-${this.computedDensity()}`,
            this.computedIsSelected() && 'scheduler-all-day-event-ui-selected',
            this.computedIsDragging() && 'scheduler-all-day-event-ui-dragging',
            this.computedIsMultiDrag() && 'scheduler-all-day-event-ui-multi-drag'
        ]
            .filter(Boolean)
            .join(' ')
    );
}
