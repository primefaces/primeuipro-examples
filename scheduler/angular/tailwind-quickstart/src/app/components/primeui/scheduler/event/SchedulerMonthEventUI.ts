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
            <span class="shrink-0 text-surface-400" aria-hidden="true">&lt;</span>
        }
        <span [class]="isInline() ? 'size-2 shrink-0 rounded-full' : 'h-full min-h-3 w-0.5 shrink-0 rounded-full'" [style.background-color]="accent()" aria-hidden="true"></span>
        <span [class]="isContinuationOnly() ? 'truncate' : 'min-w-0 truncate font-semibold'">
            @if (isContinuationOnly()) {
                <span aria-hidden="true">...</span>
            }
            {{ computedEvent()?.title }}
        </span>
        @if (showTime()) {
            <span class="shrink-0 truncate text-[0.65rem] text-surface-500 dark:text-surface-400">{{ computedTimeText() }}</span>
        }
        @if (computedPosition()?.isContinuationEnd && !isContinuationOnly()) {
            <span class="shrink-0 text-surface-400" aria-hidden="true">&gt;</span>
        }
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="ms-auto rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'flex h-full min-w-0 items-center gap-1 overflow-hidden rounded px-1.5 text-xs text-surface-700 dark:text-surface-200',
        '[class.border]': '!isInline()',
        '[class.shadow-sm]': '!isInline()',
        '[class.ring-2]': 'computedIsSelected()',
        '[class.ring-primary/40]': 'computedIsSelected()',
        '[class.opacity-80]': 'computedIsDragging()',
        '[class.opacity-60]': '!computedIsDropValid()',
        '[class.shadow-md]': 'computedIsMultiDrag()',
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
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly isInline = computed(() => !this.computedPosition() && !this.computedEvent()?.allDay);
    readonly isContinuationOnly = computed(() => !this.isInline() && this.computedPosition()?.isContinuationStart === true);
    readonly showTime = computed(() => this.isInline() && Boolean(this.computedTimeText()) && this.computedDensity() !== 'minimal');
    readonly rootStyle = computed(() =>
        this.isInline()
            ? { color: this.explicitTextColor() }
            : {
                  background: `light-dark(color-mix(in srgb, ${this.accent()} 10%, var(--p-content-background)), color-mix(in srgb, ${this.accent()} 24%, var(--p-content-background)))`,
                  borderColor: `light-dark(color-mix(in srgb, ${this.accent()} 28%, var(--p-content-border-color)), color-mix(in srgb, ${this.accent()} 42%, var(--p-content-border-color)))`,
                  color: this.explicitTextColor()
              }
    );
}
