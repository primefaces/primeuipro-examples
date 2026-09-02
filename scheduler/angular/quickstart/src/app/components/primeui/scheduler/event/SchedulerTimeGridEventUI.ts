import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-time-grid-event-ui',
    standalone: true,
    template: `
        <span class="scheduler-time-grid-event-ui-marker" aria-hidden="true"></span>
        <span class="scheduler-time-grid-event-ui-content">
            <span class="scheduler-time-grid-event-ui-title">{{ computedEvent()?.title }}</span>
            @if (showTime()) {
                <span class="scheduler-time-grid-event-ui-time">{{ computedTimeText() }}</span>
            }
        </span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="scheduler-time-grid-event-ui-badge" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-time-grid-event-ui-accent]': 'accent()',
        '[style.--scheduler-time-grid-event-ui-color]': 'textColor()',
        '[style.--scheduler-time-grid-event-ui-time-color]': 'timeTextColor()',
        'data-slot': 'scheduler-time-grid-event-ui'
    },
    exportAs: 'pSchedulerTimeGridEventUI'
})
export class SchedulerTimeGridEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly density = input<string | undefined>(undefined);
    readonly isSelected = input<boolean | undefined>(undefined);
    readonly isDragging = input<boolean | undefined>(undefined);
    readonly isResizing = input<boolean | undefined>(undefined);
    readonly isDropValid = input<boolean | undefined>(undefined);
    readonly isMultiDrag = input<boolean | undefined>(undefined);
    readonly selectedCount = input<number | undefined>(undefined);
    readonly timeText = input<string | undefined>(undefined);
    readonly accentColor = input<string | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event));
    readonly computedDensity = computed(() => inputFallback(this.density(), this.context?.().density));
    readonly computedIsSelected = computed(() => inputFallback(this.isSelected(), this.context?.().isSelected ?? false));
    readonly computedIsDragging = computed(() => inputFallback(this.isDragging(), this.context?.().isDragging ?? false));
    readonly computedIsResizing = computed(() => inputFallback(this.isResizing(), this.context?.().isResizing ?? false));
    readonly computedIsDropValid = computed(() => inputFallback(this.isDropValid(), this.context?.().isDropValid ?? true));
    readonly computedIsMultiDrag = computed(() => inputFallback(this.isMultiDrag(), this.context?.().isMultiDrag ?? false));
    readonly computedSelectedCount = computed(() => inputFallback(this.selectedCount(), this.context?.().selectedCount ?? 0));
    readonly computedTimeText = computed(() => inputFallback(this.timeText(), this.context?.().timeText ?? this.context?.().formattedTime ?? ''));
    readonly accent = computed(() => inputFallback(this.accentColor(), this.context?.().accentColor ?? this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)'));
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly textColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-color)');
    readonly timeTextColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-muted-color)');
    readonly showTime = computed(() => Boolean(this.computedTimeText() && !this.computedEvent()?.allDay && this.computedDensity() !== 'minimal'));
    readonly rootClasses = computed(() =>
        [
            'scheduler-time-grid-event-ui',
            this.computedDensity() && `scheduler-time-grid-event-ui--density-${this.computedDensity()}`,
            this.computedIsSelected() && 'scheduler-time-grid-event-ui-selected',
            this.computedIsDragging() && 'scheduler-time-grid-event-ui-dragging',
            this.computedIsResizing() && 'scheduler-time-grid-event-ui-resizing',
            !this.computedIsDropValid() && 'scheduler-time-grid-event-ui-invalid-drop',
            this.computedIsMultiDrag() && 'scheduler-time-grid-event-ui-multi-drag'
        ]
            .filter(Boolean)
            .join(' ')
    );
}
