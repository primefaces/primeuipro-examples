import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Times } from '@primeicons/angular/times';
import { SCHEDULER_MORE_POPOVER_CONTEXT, type SchedulerMorePopoverEventDragProps, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { ButtonDirective } from 'primeng/button';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-more-popover-ui',
    imports: [ButtonDirective, Times],
    standalone: true,
    template: `
        <header class="scheduler-overlay-ui-header scheduler-overlay-ui-header-accent">
            <div class="scheduler-overlay-ui-heading">
                <span class="scheduler-overlay-ui-title">{{ title() }}</span>
                <span class="scheduler-overlay-ui-kicker">{{ computedEventCountLabel() }}</span>
            </div>
            @if (closeCallback()) {
                <button pButton type="button" class="scheduler-overlay-ui-icon-button" [text]="true" [rounded]="true" size="small" [iconOnly]="true" [attr.aria-label]="computedCloseLabel()" (click)="closeCallback()!()">
                    <svg data-p-icon="times" size="16" aria-hidden="true"></svg>
                </button>
            }
        </header>
        <div class="scheduler-overlay-ui-list" role="list">
            @for (event of computedEvents(); track event.id) {
                @if (eventClickCallback()) {
                    <button
                        [class]="eventItemClasses(event)"
                        [attr.data-drag-enabled]="eventDragProps(event)['data-drag-enabled'] ?? null"
                        type="button"
                        role="listitem"
                        (pointerdown)="eventDragProps(event).onPointerdown?.($event)"
                        (click)="onEventClick(event, $event)"
                    >
                        <span class="scheduler-overlay-ui-dot" [style.background-color]="colorFor(event)" aria-hidden="true"></span>
                        <span class="scheduler-overlay-ui-list-title">{{ event.title }}</span>
                    </button>
                } @else {
                    <div class="scheduler-overlay-ui-list-item" role="listitem">
                        <span class="scheduler-overlay-ui-dot" [style.background-color]="colorFor(event)" aria-hidden="true"></span>
                        <span class="scheduler-overlay-ui-list-title">{{ event.title }}</span>
                    </div>
                }
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'scheduler-overlay-ui scheduler-overlay-ui-more-popover', 'data-slot': 'scheduler-more-popover-ui' },
    exportAs: 'pSchedulerMorePopoverUI'
})
export class SchedulerMorePopoverUI {
    private readonly context = inject(SCHEDULER_MORE_POPOVER_CONTEXT, { optional: true });
    readonly events = input<SchedulerEventModel[] | undefined>(undefined);
    readonly date = input<Date | undefined>(undefined);
    readonly formattedDate = input<string | undefined>(undefined);
    readonly eventCountLabel = input<string | undefined>(undefined);
    readonly closeLabel = input<string | undefined>(undefined);
    readonly close = input<(() => void) | undefined>(undefined);
    readonly eventClick = input<((event: SchedulerEventModel, nativeEvent?: MouseEvent) => void) | undefined>(undefined);
    readonly computedEvents = computed(() => inputFallback(this.events(), this.context?.().events ?? []));
    readonly title = computed(() => inputFallback(this.formattedDate(), this.context?.().formattedDate ?? (this.date() ?? this.context?.().date)?.toLocaleDateString() ?? 'More events'));
    readonly computedEventCountLabel = computed(() => inputFallback(this.eventCountLabel(), this.context?.().eventCountLabel ?? `${this.computedEvents().length} ${this.computedEvents().length === 1 ? 'event' : 'events'}`));
    readonly computedCloseLabel = computed(() => inputFallback(this.closeLabel(), this.context?.().closeLabel ?? 'Close'));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly eventClickCallback = computed(() => inputFallback(this.eventClick(), this.context?.().eventClick ?? this.context?.().onEventClick));

    colorFor(event: SchedulerEventModel): string {
        return event.color ?? event.borderColor ?? 'var(--p-primary-color)';
    }

    onEventClick(event: SchedulerEventModel, nativeEvent: MouseEvent): void {
        this.eventClickCallback()?.(event, nativeEvent);
    }

    eventDragProps(event: SchedulerEventModel): SchedulerMorePopoverEventDragProps {
        return this.context?.().getEventDragProps(event) ?? {};
    }

    eventItemClasses(event: SchedulerEventModel): string {
        return ['scheduler-overlay-ui-list-item', 'scheduler-overlay-ui-list-item-interactive', this.context?.().canDragEvent(event) && 'scheduler-overlay-ui-list-item-draggable', this.eventDragProps(event).class].filter(Boolean).join(' ');
    }
}
