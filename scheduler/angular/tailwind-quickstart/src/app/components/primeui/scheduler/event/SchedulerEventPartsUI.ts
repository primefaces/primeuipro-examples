import { ChangeDetectionStrategy, Component, computed, Directive, inject, input, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';
import { SchedulerMonthEventUI } from './SchedulerMonthEventUI';

@Directive()
abstract class EventPartState {
    protected readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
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
    readonly surfaceStyle = computed(() => ({
        background: `light-dark(color-mix(in srgb, ${this.accent()} 10%, var(--p-content-background)), color-mix(in srgb, ${this.accent()} 24%, var(--p-content-background)))`,
        borderColor: `light-dark(color-mix(in srgb, ${this.accent()} 28%, var(--p-content-border-color)), color-mix(in srgb, ${this.accent()} 42%, var(--p-content-border-color)))`,
        color: this.explicitTextColor()
    }));
}

@Component({
    selector: 'p-scheduler-time-grid-event-ui',
    standalone: true,
    template: `
        @if (computedDensity() !== 'minimal') {
            <span class="h-full min-h-3 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
        }
        <span class="min-w-0 overflow-hidden">
            <span class="block truncate font-semibold leading-tight">{{ computedEvent()?.title }}</span>
            @if (computedTimeText() && !computedEvent()?.allDay && computedDensity() !== 'minimal') {
                <span class="block truncate text-[0.68rem] leading-tight text-surface-500 dark:text-surface-400">{{ computedTimeText() }}</span>
            }
        </span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="absolute end-1 top-1 rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'relative grid h-full min-h-0 min-w-0 grid-cols-[2px_minmax(0,1fr)] items-start gap-1 overflow-hidden rounded-md border px-1.5 py-1 text-xs shadow-sm',
        '[class.ring-2]': 'computedIsSelected()',
        '[class.ring-primary/40]': 'computedIsSelected()',
        '[class.grid-cols-1]': "computedDensity() === 'minimal'",
        '[class.px-1]': "computedDensity() === 'minimal'",
        '[class.py-0.5]': "computedDensity() === 'minimal'",
        '[class.opacity-80]': 'computedIsDragging()',
        '[class.opacity-60]': '!computedIsDropValid()',
        '[class.shadow-md]': 'computedIsMultiDrag()',
        '[style]': 'surfaceStyle()',
        'data-slot': 'scheduler-time-grid-event-ui'
    },
    exportAs: 'pSchedulerTimeGridEventUI'
})
export class SchedulerTimeGridEventUI extends EventPartState {}

@Component({
    selector: 'p-scheduler-all-day-event-ui',
    standalone: true,
    template: `
        <span class="h-full min-h-3 w-0.5 shrink-0 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
        <span class="truncate font-semibold">{{ computedEvent()?.title }}</span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="ms-auto rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'flex h-full min-w-0 items-center gap-1.5 overflow-hidden rounded-md border px-2 py-1 text-xs shadow-sm',
        '[class.ring-2]': 'computedIsSelected()',
        '[class.ring-primary/40]': 'computedIsSelected()',
        '[class.opacity-80]': 'computedIsDragging()',
        '[class.shadow-md]': 'computedIsMultiDrag()',
        '[style]': 'surfaceStyle()',
        'data-slot': 'scheduler-all-day-event-ui'
    },
    exportAs: 'pSchedulerAllDayEventUI'
})
export class SchedulerAllDayEventUI extends EventPartState {}

@Component({
    selector: 'p-scheduler-agenda-event-ui',
    standalone: true,
    template: `
        <span class="h-8 w-1 shrink-0 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
        <span class="min-w-0 flex-1 truncate font-semibold">{{ computedEvent()?.title }}</span>
        @if (computedTimeText()) {
            <span class="shrink-0 text-xs text-surface-500 dark:text-surface-400">{{ computedTimeText() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'flex min-w-0 items-center gap-2 rounded-md border px-3 py-2 text-sm shadow-sm',
        '[class.ring-2]': 'computedIsSelected()',
        '[class.ring-primary/40]': 'computedIsSelected()',
        '[class.opacity-80]': 'computedIsDragging()',
        '[style]': 'surfaceStyle()',
        'data-slot': 'scheduler-agenda-event-ui'
    },
    exportAs: 'pSchedulerAgendaEventUI'
})
export class SchedulerAgendaEventUI extends EventPartState {}

@Component({
    selector: 'p-scheduler-timeline-event-ui',
    standalone: true,
    template: `
        @if (computedDensity() !== 'minimal') {
            <span class="h-full min-h-3 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
        }
        <span [class]="contentClasses()">
            <span class="block truncate font-semibold leading-tight">{{ computedEvent()?.title }}</span>
            @if (computedTimeText() && computedDensity() !== 'minimal') {
                <span class="block truncate text-[0.68rem] leading-tight text-surface-500 dark:text-surface-400">{{ computedTimeText() }}</span>
            }
        </span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="absolute end-1 top-1 rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-contrast" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-timeline-event-ui relative grid h-full min-h-0 min-w-0 grid-cols-[2px_minmax(0,1fr)] items-start gap-1 overflow-clip rounded-md border px-1.5 py-1 text-xs shadow-sm',
        '[class.scheduler-timeline-event-ui--year]': 'isYear()',
        '[class.ring-2]': 'computedIsSelected()',
        '[class.ring-primary/40]': 'computedIsSelected()',
        '[class.grid-cols-1]': "computedDensity() === 'minimal'",
        '[class.px-1]': "computedDensity() === 'minimal'",
        '[class.py-0.5]': "computedDensity() === 'minimal' || isYear()",
        '[class.rounded-sm]': 'isYear()',
        '[class.opacity-80]': 'computedIsDragging()',
        '[class.opacity-60]': '!computedIsDropValid()',
        '[class.shadow-md]': 'computedIsMultiDrag()',
        '[style]': 'surfaceStyle()',
        '[attr.data-scroll-motion]': "isYear() ? null : 'native-sticky'",
        'data-slot': 'scheduler-timeline-event-ui'
    },
    exportAs: 'pSchedulerTimelineEventUI'
})
export class SchedulerTimelineEventUI extends EventPartState {
    readonly isYear = computed(() => this.context?.().surface === 'timeline-year' || this.context?.().variant === 'timeline-year');
    readonly contentClasses = computed(() => ['scheduler-timeline-event-ui-content min-w-0 max-w-full overflow-hidden', !this.isYear() && 'sticky start-2.5 w-max justify-self-start'].filter(Boolean).join(' '));
}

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
                <p-scheduler-timeline-event-ui [event]="computedEvent()" />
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
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event));
    readonly resolvedVariant = computed(() => inputFallback(this.variant(), this.context?.().surface === 'time-grid' ? (this.context?.().variant ?? 'timed') : (this.context?.().surface ?? (this.computedEvent()?.allDay ? 'all-day' : 'timed'))));
}
