import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, input, signal, viewChild, ViewEncapsulation } from '@angular/core';
import { isSchedulerAutoTextColor, SCHEDULER_EVENT_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

const TIMELINE_EVENT_CONTENT_SAFE_PADDING = 16;

@Component({
    selector: 'p-scheduler-timeline-event-ui',
    standalone: true,
    template: `
        @if (!isYear()) {
            <span class="scheduler-timeline-event-ui-marker" aria-hidden="true"></span>
        }
        <span #content class="scheduler-timeline-event-ui-content" [style]="contentStyle()">
            <span class="scheduler-timeline-event-ui-title">{{ computedEvent()?.title }}</span>
            @if (showTime()) {
                <span class="scheduler-timeline-event-ui-time">{{ computedTimeText() }}</span>
            }
        </span>
        @if (computedIsMultiDrag() && computedSelectedCount()) {
            <span class="scheduler-timeline-event-ui-badge" aria-hidden="true">{{ computedSelectedCount() }}</span>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': 'rootClasses()',
        '[style.--scheduler-timeline-event-ui-accent]': 'accent()',
        '[style.--scheduler-timeline-event-ui-color]': 'textColor()',
        '[style.--scheduler-timeline-event-ui-time-color]': 'timeTextColor()',
        '[style.--p-scheduler-timeline-event-content-offset]': 'contentOffsetStyle()',
        '[style.--p-scheduler-timeline-event-content-max-offset]': 'contentMaxOffsetStyle()',
        '[attr.data-content-direction]': "resolvedContentLayout().offset < 0 ? 'rtl' : 'ltr'",
        '[attr.data-scroll-motion]': "isYear() ? null : 'native-sticky'",
        'data-slot': 'scheduler-timeline-event-ui'
    },
    exportAs: 'pSchedulerTimelineEventUI'
})
export class SchedulerTimelineEventUI {
    private readonly context = inject(SCHEDULER_EVENT_CONTEXT, { optional: true });
    private readonly destroyRef = inject(DestroyRef);
    readonly event = input<SchedulerEventModel | undefined>(undefined);
    readonly variant = input<string | undefined>(undefined);
    readonly density = input<string | undefined>(undefined);
    readonly availableWidth = input<number | undefined>(undefined);
    readonly isSelected = input<boolean | undefined>(undefined);
    readonly isDragging = input<boolean | undefined>(undefined);
    readonly isResizing = input<boolean | undefined>(undefined);
    readonly isDropValid = input<boolean | undefined>(undefined);
    readonly isMultiDrag = input<boolean | undefined>(undefined);
    readonly selectedCount = input<number | undefined>(undefined);
    readonly timeText = input<string | undefined>(undefined);
    readonly accentColor = input<string | undefined>(undefined);
    readonly contentOffset = input<number | undefined>(undefined);
    readonly contentMaxWidth = input<number | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event));
    readonly resolvedVariant = computed(() => inputFallback(this.variant(), this.context?.().variant ?? this.context?.().surface));
    readonly computedDensity = computed(() => inputFallback(this.density(), this.context?.().density));
    readonly computedAvailableWidth = computed(() => inputFallback(this.availableWidth(), this.context?.().availableWidth));
    readonly computedIsSelected = computed(() => inputFallback(this.isSelected(), this.context?.().isSelected ?? false));
    readonly computedIsDragging = computed(() => inputFallback(this.isDragging(), this.context?.().isDragging ?? false));
    readonly computedIsResizing = computed(() => inputFallback(this.isResizing(), this.context?.().isResizing ?? false));
    readonly computedIsDropValid = computed(() => inputFallback(this.isDropValid(), this.context?.().isDropValid ?? true));
    readonly computedIsMultiDrag = computed(() => inputFallback(this.isMultiDrag(), this.context?.().isMultiDrag ?? false));
    readonly computedSelectedCount = computed(() => inputFallback(this.selectedCount(), this.context?.().selectedCount ?? 0));
    readonly computedTimeText = computed(() => inputFallback(this.timeText(), this.context?.().timeText ?? this.context?.().formattedTime ?? ''));
    readonly accent = computed(() => inputFallback(this.accentColor(), this.context?.().accentColor ?? this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)'));
    readonly computedContentOffset = computed(() => inputFallback(this.contentOffset(), this.context?.().contentOffset ?? 0));
    readonly computedContentMaxWidth = computed(() => inputFallback(this.contentMaxWidth(), this.context?.().contentMaxWidth));
    readonly explicitTextColor = computed(() => (isSchedulerAutoTextColor(this.computedEvent()) ? undefined : this.computedEvent()?.textColor));
    readonly textColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-color)');
    readonly timeTextColor = computed(() => this.explicitTextColor() ?? 'var(--p-text-muted-color)');
    readonly isYear = computed(() => this.resolvedVariant() === 'timeline-year');
    readonly showTime = computed(() => Boolean(this.computedTimeText() && !this.computedEvent()?.allDay && this.computedDensity() !== 'minimal' && (this.isYear() || this.computedAvailableWidth() == null || this.computedAvailableWidth()! >= 140)));
    private readonly content = viewChild<ElementRef<HTMLElement>>('content');
    private readonly contentNaturalWidth = signal(0);
    private resizeObserver: ResizeObserver | null = null;
    private observedContent: HTMLElement | null = null;
    private destroyed = false;
    readonly resolvedContentLayout = computed(() => {
        if (this.isYear()) return { offset: 0, maxOffset: 0, maxWidth: undefined };

        const availableWidth = finiteNonNegative(this.computedAvailableWidth());
        const safeAvailableWidth = availableWidth == null ? undefined : Math.max(0, availableWidth - TIMELINE_EVENT_CONTENT_SAFE_PADDING);
        const contentLimit = minDefined(finiteNonNegative(this.computedContentMaxWidth()), safeAvailableWidth);
        const measuredWidth = finiteNonNegative(this.contentNaturalWidth());
        const contentWidth = minDefined(measuredWidth && measuredWidth > 0 ? measuredWidth : contentLimit, contentLimit);
        const desiredOffset = Number.isFinite(this.computedContentOffset()) ? this.computedContentOffset() : 0;
        const sign = desiredOffset < 0 ? -1 : 1;
        const maxOffset = availableWidth != null && contentWidth != null ? Math.max(0, availableWidth - contentWidth - TIMELINE_EVENT_CONTENT_SAFE_PADDING) : Math.abs(desiredOffset);

        return { offset: sign * Math.min(Math.abs(desiredOffset), maxOffset), maxOffset, maxWidth: contentLimit };
    });
    readonly contentStyle = computed<Record<string, string>>(() => {
        const layout = this.resolvedContentLayout();
        const style: Record<string, string> = {};

        if (layout.maxWidth != null) style['maxWidth'] = `${layout.maxWidth}px`;

        return style;
    });
    readonly contentOffsetStyle = computed(() => `${this.resolvedContentLayout().offset}px`);
    readonly contentMaxOffsetStyle = computed(() => `${this.resolvedContentLayout().maxOffset}px`);
    readonly rootClasses = computed(() =>
        [
            'scheduler-timeline-event-ui',
            this.isYear() && 'scheduler-timeline-event-ui--year',
            this.computedDensity() && `scheduler-timeline-event-ui--density-${this.computedDensity()}`,
            this.computedIsSelected() && 'scheduler-timeline-event-ui-selected',
            this.computedIsDragging() && 'scheduler-timeline-event-ui-dragging',
            this.computedIsResizing() && 'scheduler-timeline-event-ui-resizing',
            !this.computedIsDropValid() && 'scheduler-timeline-event-ui-invalid-drop',
            this.computedIsMultiDrag() && 'scheduler-timeline-event-ui-multi-drag'
        ]
            .filter(Boolean)
            .join(' ')
    );

    constructor() {
        this.destroyRef.onDestroy(() => this.destroy());
        afterRenderEffect(() => {
            const content = this.content()?.nativeElement;

            void this.computedEvent()?.title;
            this.computedTimeText();
            this.showTime();
            this.computedAvailableWidth();
            this.computedContentMaxWidth();
            queueMicrotask(() => {
                if (this.destroyed || !content) return;

                this.measureContent(content);
                this.observeContent(content);
            });
        });
    }

    private destroy(): void {
        this.destroyed = true;
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
        this.observedContent = null;
    }

    private measureContent(content: HTMLElement): void {
        const childWidths = [...content.children].map((child) => (child instanceof HTMLElement ? measureInlineContentWidth(child) : 0)).filter((width) => width > 0);

        this.contentNaturalWidth.set(Math.ceil(childWidths.length > 0 ? Math.max(...childWidths) : content.scrollWidth));
    }

    private observeContent(content: HTMLElement): void {
        if (this.observedContent === content || typeof ResizeObserver === 'undefined') return;

        this.resizeObserver?.disconnect();
        this.resizeObserver = new ResizeObserver(() => this.measureContent(content));
        this.resizeObserver.observe(content);

        for (const child of [...content.children]) {
            if (child instanceof HTMLElement) this.resizeObserver.observe(child);
        }

        this.observedContent = content;
    }
}

function finiteNonNegative(value: unknown): number | undefined {
    return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : undefined;
}

function minDefined(...values: Array<number | undefined>): number | undefined {
    const finiteValues = values.filter((value): value is number => value !== undefined);

    return finiteValues.length > 0 ? Math.min(...finiteValues) : undefined;
}

function measureInlineContentWidth(element: HTMLElement): number {
    const range = element.ownerDocument.createRange();

    range.selectNodeContents(element);
    const width = typeof range.getBoundingClientRect === 'function' ? range.getBoundingClientRect().width : 0;

    range.detach?.();

    return width > 0 ? width : element.scrollWidth;
}
