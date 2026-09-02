import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';

interface SchedulerMonthEventPosition {
    isContinuationStart?: boolean;
    isContinuationEnd?: boolean;
}

@Component({
    selector: 'p-scheduler-month-event-ui',
    standalone: true,
    template: `
        @if (computedPosition()?.isContinuationStart && !isContinuationOnly()) {
            <span class="scheduler-month-event-ui-continuation" aria-hidden="true">&lt;</span>
        }
        <span [class]="isInline() ? 'scheduler-month-event-ui-dot' : 'scheduler-month-event-ui-marker'" aria-hidden="true"></span>
        <span [class]="isContinuationOnly() ? 'scheduler-month-event-ui-content scheduler-month-event-ui-content--continuation' : 'scheduler-month-event-ui-content'">
            @if (isContinuationOnly()) {
                <span class="scheduler-month-event-ui-continuation" aria-hidden="true">...</span>
            }
            <span class="scheduler-month-event-ui-title">{{ computedEvent()?.title }}</span>
            @if (showTime()) {
                <span class="scheduler-month-event-ui-time">{{ computedTimeText() }}</span>
            }
        </span>
        @if (computedPosition()?.isContinuationEnd && !isContinuationOnly()) {
            <span class="scheduler-month-event-ui-continuation" aria-hidden="true">&gt;</span>
        }
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="scheduler-month-event-ui-badge" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style]': 'rootStyle()',
        'data-slot': 'scheduler-month-event-ui'
    },
    exportAs: 'pSchedulerMonthEventUI'
})
export class SchedulerMonthEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });

    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly density = input<string | undefined>(undefined);
    readonly position = input<SchedulerMonthEventPosition | undefined>(undefined);
    readonly isSelected = input<boolean | undefined>(undefined);
    readonly isDragging = input<boolean | undefined>(undefined);
    readonly isDropValid = input<boolean | undefined>(undefined);
    readonly isMultiDrag = input<boolean | undefined>(undefined);
    readonly selectedCount = input<number | undefined>(undefined);
    readonly timeText = input<string | undefined>(undefined);
    readonly accentColor = input<string | undefined>(undefined);

    readonly computedEvent = computed(() => this.event() ?? this.context?.().event);
    readonly computedDensity = computed(() => this.density() ?? this.context?.().density);
    readonly computedPosition = computed(() => this.position() ?? (this.context?.().position as SchedulerMonthEventPosition | undefined));
    readonly computedIsSelected = computed(() => this.isSelected() ?? this.context?.().isSelected ?? false);
    readonly computedIsDragging = computed(() => this.isDragging() ?? this.context?.().isDragging ?? false);
    readonly computedIsDropValid = computed(() => this.isDropValid() ?? this.context?.().isDropValid ?? true);
    readonly computedIsMultiDrag = computed(() => this.isMultiDrag() ?? this.context?.().isMultiDrag ?? false);
    readonly computedSelectedCount = computed(() => this.selectedCount() ?? this.context?.().selectedCount ?? 0);
    readonly computedTimeText = computed(() => this.timeText() ?? this.context?.().timeText ?? this.context?.().formattedTime ?? '');
    readonly accent = computed(() => this.accentColor() ?? this.context?.().accentColor ?? this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)');
    readonly isInline = computed(() => !this.computedPosition() && !this.computedEvent()?.allDay);
    readonly isContinuationOnly = computed(() => !this.isInline() && this.computedPosition()?.isContinuationStart === true);
    readonly showTime = computed(() => this.isInline() && Boolean(this.computedTimeText()) && this.computedDensity() !== 'minimal');
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly rootClasses = computed(() =>
        [
            'scheduler-month-event-ui',
            this.isInline() ? 'scheduler-month-event-ui--inline' : 'scheduler-month-event-ui--spanning',
            !this.isInline() && this.computedEvent()?.allDay && 'scheduler-month-event-ui--all-day',
            this.isContinuationOnly() && 'scheduler-month-event-ui--continuation-only',
            this.computedDensity() && `scheduler-month-event-ui--density-${this.computedDensity()}`,
            this.computedIsSelected() && 'scheduler-month-event-ui-selected',
            this.computedIsDragging() && 'scheduler-month-event-ui-dragging',
            !this.computedIsDropValid() && 'scheduler-month-event-ui-invalid-drop',
            this.computedIsMultiDrag() && 'scheduler-month-event-ui-multi-drag'
        ]
            .filter(Boolean)
            .join(' ')
    );
    readonly rootStyle = computed(() => ({
        '--scheduler-month-event-ui-accent': this.accent(),
        '--scheduler-month-event-ui-color': this.explicitTextColor() ?? 'var(--p-text-color)',
        '--scheduler-month-event-ui-time-color': this.explicitTextColor() ?? 'var(--p-text-muted-color)'
    }));
}
