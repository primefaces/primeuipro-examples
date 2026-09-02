import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Calendar } from '@primeicons/angular/calendar';
import { Clock } from '@primeicons/angular/clock';
import { Map } from '@primeicons/angular/map';
import { MapMarker } from '@primeicons/angular/map-marker';
import { Stopwatch } from '@primeicons/angular/stopwatch';
import { Times } from '@primeicons/angular/times';
import { SCHEDULER_EVENT_POPOVER_CONTEXT, type SchedulerEventModel, type SchedulerResourceModel } from '@primeui/angular-scheduler';
import { ButtonDirective } from 'primeng/button';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-event-popover-ui',
    imports: [ButtonDirective, Calendar, Clock, Map, MapMarker, Stopwatch, Times],
    standalone: true,
    template: `
        <header class="scheduler-overlay-ui-header">
            <span class="scheduler-overlay-ui-marker" aria-hidden="true"></span>
            <div class="scheduler-overlay-ui-heading">
                <span class="scheduler-overlay-ui-title">{{ computedEvent()?.title }}</span>
                @if (computedView()) {
                    <span class="scheduler-overlay-ui-kicker">{{ computedView() }}</span>
                }
            </div>
            @if (closeCallback()) {
                <button pButton type="button" class="scheduler-overlay-ui-icon-button" [text]="true" [rounded]="true" size="small" [iconOnly]="true" aria-label="Close" (click)="closeCallback()!()">
                    <svg data-p-icon="times" size="16" aria-hidden="true"></svg>
                </button>
            }
        </header>
        @if (hasMeta()) {
            <div class="scheduler-overlay-ui-body">
                @if (computedFormattedTime()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="clock" size="12" aria-hidden="true"></svg><span>{{ computedFormattedTime() }}</span>
                    </div>
                }
                @if (computedFormattedDate()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="calendar" size="12" aria-hidden="true"></svg><span>{{ computedFormattedDate() }}</span>
                    </div>
                }
                @if (computedFormattedDuration()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="stopwatch" size="12" aria-hidden="true"></svg><span>{{ computedFormattedDuration() }}</span>
                    </div>
                }
                @if (computedResource()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="map" size="12" aria-hidden="true"></svg><span>{{ computedResource()?.title }}</span>
                    </div>
                }
                @if (description()) {
                    <p class="scheduler-overlay-ui-description">{{ description() }}</p>
                }
                @if (location()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="map-marker" size="12" aria-hidden="true"></svg><span>{{ location() }}</span>
                    </div>
                }
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-overlay-ui scheduler-overlay-ui-popover',
        'data-slot': 'scheduler-event-popover-ui',
        '[style.--scheduler-overlay-ui-accent]': 'accent()'
    },
    exportAs: 'pSchedulerEventPopoverUI'
})
export class SchedulerEventPopoverUI {
    private readonly context = inject(SCHEDULER_EVENT_POPOVER_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | null | undefined>(undefined);
    readonly view = input<string | undefined>(undefined);
    readonly resource = input<SchedulerResourceModel | null | undefined>(undefined);
    readonly formattedTime = input<string | undefined>(undefined);
    readonly formattedDate = input<string | undefined>(undefined);
    readonly formattedDuration = input<string | undefined>(undefined);
    readonly close = input<(() => void) | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event ?? null));
    readonly computedView = computed(() => inputFallback(this.view(), this.context?.().view ?? ''));
    readonly computedResource = computed(() => inputFallback(this.resource(), this.context?.().resource ?? null));
    readonly computedFormattedTime = computed(() => inputFallback(this.formattedTime(), this.context?.().formattedTime ?? ''));
    readonly computedFormattedDate = computed(() => inputFallback(this.formattedDate(), this.context?.().formattedDate ?? ''));
    readonly computedFormattedDuration = computed(() => inputFallback(this.formattedDuration(), this.context?.().formattedDuration ?? ''));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly accent = computed(() => this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)');
    readonly description = computed(() => String(this.computedEvent()?.metadata?.['description'] ?? ''));
    readonly location = computed(() => String(this.computedEvent()?.metadata?.['location'] ?? ''));
    readonly hasMeta = computed(() => Boolean(this.computedFormattedTime() || this.computedFormattedDate() || this.computedFormattedDuration() || this.computedResource() || this.description() || this.location()));
}
