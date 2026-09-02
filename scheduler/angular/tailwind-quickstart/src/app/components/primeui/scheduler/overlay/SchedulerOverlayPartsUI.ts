import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Calendar } from '@primeicons/angular/calendar';
import { Clock } from '@primeicons/angular/clock';
import { Map } from '@primeicons/angular/map';
import { MapMarker } from '@primeicons/angular/map-marker';
import { Stopwatch } from '@primeicons/angular/stopwatch';
import { Times } from '@primeicons/angular/times';
import {
    SCHEDULER_CONTEXT_MENU_CONTEXT,
    SCHEDULER_EVENT_POPOVER_CONTEXT,
    SCHEDULER_MORE_POPOVER_CONTEXT,
    SCHEDULER_QUICK_INFO_CONTEXT,
    type SchedulerContextMenuItem,
    type SchedulerEventModel,
    type SchedulerMorePopoverEventDragProps,
    type SchedulerResourceModel
} from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

const overlayHost = 'block min-w-70 overflow-hidden rounded-lg border border-surface-200 bg-white text-surface-950 shadow-xl dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0';
const iconButton =
    'inline-flex size-8 items-center justify-center rounded-md text-surface-500 hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-surface-800 dark:hover:text-surface-0';

@Component({
    selector: 'p-scheduler-event-popover-ui',
    imports: [Calendar, Clock, Map, MapMarker, Stopwatch, Times],
    standalone: true,
    template: `
        <header class="flex items-start gap-3 px-4 py-3">
            <span class="h-9 w-1 shrink-0 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
            <div class="min-w-0 flex-1">
                <span class="block truncate text-sm font-bold">{{ computedEvent()?.title }}</span>
                @if (computedView()) {
                    <span class="block truncate text-xs text-surface-500 dark:text-surface-400">{{ computedView() }}</span>
                }
            </div>
            @if (closeCallback()) {
                <button class="${iconButton}" type="button" aria-label="Close" (click)="closeCallback()!()"><svg data-p-icon="times" size="16" aria-hidden="true"></svg></button>
            }
        </header>
        @if (hasMeta()) {
            <div class="flex max-h-64 flex-col gap-2 overflow-y-auto px-4 pb-4 text-sm text-surface-600 dark:text-surface-300">
                @if (computedFormattedTime()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="clock" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ computedFormattedTime() }}</span>
                    </div>
                }
                @if (computedFormattedDate()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="calendar" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ computedFormattedDate() }}</span>
                    </div>
                }
                @if (computedFormattedDuration()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="stopwatch" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ computedFormattedDuration() }}</span>
                    </div>
                }
                @if (computedResource()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="map" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ computedResource()?.title }}</span>
                    </div>
                }
                @if (description()) {
                    <p class="m-0 leading-relaxed">{{ description() }}</p>
                }
                @if (location()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="map-marker" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ location() }}</span>
                    </div>
                }
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: overlayHost, 'data-slot': 'scheduler-event-popover-ui' },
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

@Component({
    selector: 'p-scheduler-quick-info-ui',
    imports: [MapMarker, Times],
    standalone: true,
    template: `
        <header class="flex items-start gap-3 px-4 py-3">
            <span class="h-9 w-1 shrink-0 rounded-full" [style.background-color]="accent()" aria-hidden="true"></span>
            <div class="min-w-0 flex-1">
                <span class="block truncate text-sm font-bold">{{ computedEvent()?.title }}</span>
                @if (computedFormattedTime()) {
                    <span class="block truncate text-xs text-surface-500 dark:text-surface-400">{{ computedFormattedTime() }}</span>
                }
                @if (computedFormattedDate()) {
                    <span class="block truncate text-xs text-surface-500 dark:text-surface-400">{{ computedFormattedDate() }}</span>
                }
            </div>
            @if (closeCallback()) {
                <button class="${iconButton}" type="button" aria-label="Close" (click)="closeCallback()!()"><svg data-p-icon="times" size="16" aria-hidden="true"></svg></button>
            }
        </header>
        @if (description() || location()) {
            <div class="space-y-2 px-4 pb-4 text-sm text-surface-600 dark:text-surface-300">
                @if (description()) {
                    <p class="m-0 leading-relaxed">{{ description() }}</p>
                }
                @if (location()) {
                    <div class="flex gap-2">
                        <svg data-p-icon="map-marker" class="mt-0.5 text-xs text-primary" size="12" aria-hidden="true"></svg><span>{{ location() }}</span>
                    </div>
                }
            </div>
        }
        @if (computedShowFooter()) {
            <footer class="flex justify-end border-t border-surface-200 bg-surface-50 px-4 py-3 dark:border-surface-700 dark:bg-surface-950">
                @if (!computedCanEdit() && !computedCanDelete()) {
                    <span class="text-xs font-medium text-surface-500 dark:text-surface-400">Actions unavailable</span>
                } @else {
                    <div class="flex gap-2">
                        @if (computedCanEdit()) {
                            <button class="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-contrast focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" type="button" (click)="editEvent()">Edit</button>
                        }
                        @if (computedCanDelete()) {
                            <button
                                class="rounded-md border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950"
                                type="button"
                                (click)="removeEvent()"
                            >
                                Delete
                            </button>
                        }
                    </div>
                }
            </footer>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: `${overlayHost} box-border max-w-full`, 'data-slot': 'scheduler-quick-info-ui' },
    exportAs: 'pSchedulerQuickInfoUI'
})
export class SchedulerQuickInfoUI {
    private readonly context = inject(SCHEDULER_QUICK_INFO_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | null | undefined>(undefined);
    readonly canEdit = input<boolean | undefined>(undefined);
    readonly canDelete = input<boolean | undefined>(undefined);
    readonly showFooter = input<boolean | undefined>(undefined);
    readonly formattedTime = input<string | undefined>(undefined);
    readonly formattedDate = input<string | undefined>(undefined);
    readonly close = input<(() => void) | undefined>(undefined);
    readonly edit = input<(() => void) | undefined>(undefined);
    readonly delete = input<(() => void) | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event ?? null));
    readonly computedCanEdit = computed(() => inputFallback(this.canEdit(), this.context?.().canEdit ?? false));
    readonly computedCanDelete = computed(() => inputFallback(this.canDelete(), this.context?.().canDelete ?? false));
    readonly computedShowFooter = computed(() => inputFallback(this.showFooter(), this.context?.().showFooter ?? false));
    readonly computedFormattedTime = computed(() => inputFallback(this.formattedTime(), this.context?.().formattedTime ?? ''));
    readonly computedFormattedDate = computed(() => inputFallback(this.formattedDate(), this.context?.().formattedDate ?? ''));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly accent = computed(() => this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)');
    readonly description = computed(() => String(this.computedEvent()?.metadata?.['description'] ?? ''));
    readonly location = computed(() => String(this.computedEvent()?.metadata?.['location'] ?? ''));

    editEvent(): void {
        (this.edit() ?? this.context?.().openEditor ?? this.context?.().edit)?.();
    }

    removeEvent(): void {
        (this.delete() ?? this.context?.().deleteEvent ?? this.context?.().delete)?.();
    }
}

@Component({
    selector: 'p-scheduler-more-popover-ui',
    imports: [Times],
    standalone: true,
    template: `
        <header class="flex items-start justify-between gap-3 border-b border-primary/20 bg-primary/10 px-4 py-3">
            <div class="min-w-0">
                <span class="block truncate text-sm font-bold">{{ title() }}</span>
                <span class="block text-xs text-surface-500 dark:text-surface-400">{{ computedEventCountLabel() }}</span>
            </div>
            @if (closeCallback()) {
                <button class="${iconButton} hover:bg-white/70" type="button" [attr.aria-label]="computedCloseLabel()" (click)="closeCallback()!()"><svg data-p-icon="times" size="16" aria-hidden="true"></svg></button>
            }
        </header>
        <div class="flex max-h-80 flex-col gap-1 overflow-y-auto p-2" role="list">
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
                        <span class="size-2.5 shrink-0 rounded-full" [style.background-color]="colorFor(event)" aria-hidden="true"></span>
                        <span class="min-w-0 truncate font-semibold">{{ event.title }}</span>
                    </button>
                } @else {
                    <div [class]="eventItemClasses(event)" [attr.data-drag-enabled]="eventDragProps(event)['data-drag-enabled'] ?? null" role="listitem" (pointerdown)="eventDragProps(event).onPointerdown?.($event)">
                        <span class="size-2.5 shrink-0 rounded-full" [style.background-color]="colorFor(event)" aria-hidden="true"></span>
                        <span class="min-w-0 truncate font-semibold">{{ event.title }}</span>
                    </div>
                }
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: overlayHost, 'data-slot': 'scheduler-more-popover-ui' },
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
        return [
            'flex min-w-0 items-center gap-2 rounded-md px-2.5 py-2 text-start text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary',
            this.eventClickCallback() && 'hover:bg-surface-100 dark:hover:bg-surface-800',
            this.context?.().canDragEvent(event) && 'cursor-grab active:cursor-grabbing',
            this.eventDragProps(event).class
        ]
            .filter(Boolean)
            .join(' ');
    }
}

export interface SchedulerContextMenuUIItem extends SchedulerContextMenuItem {
    icon?: string;
    separator?: boolean;
    disabled?: boolean;
    command?: () => void;
}

@Component({
    selector: 'p-scheduler-context-menu-ui',
    standalone: true,
    template: `
        <div class="flex flex-col gap-0.5 p-1" role="menu">
            @for (item of computedItems(); track item.id) {
                @if (item.separator) {
                    <div class="my-1 h-px bg-surface-200 dark:bg-surface-700" role="separator"></div>
                } @else {
                    <button
                        class="box-border flex min-h-8 w-full min-w-0 items-center gap-2 rounded border border-transparent bg-transparent px-2 py-1.5 text-start text-[0.8125rem] font-semibold leading-5 text-surface-800 transition-colors hover:bg-surface-100 hover:text-surface-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent dark:text-surface-100 dark:hover:bg-surface-800 dark:hover:text-surface-0"
                        type="button"
                        role="menuitem"
                        [disabled]="item.disabled"
                        (click)="activate(item)"
                    >
                        <span class="min-w-0 truncate">{{ item.label }}</span>
                    </button>
                }
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'block w-max min-w-[8.75rem] max-w-56 overflow-hidden rounded-lg border border-surface-200 bg-white text-surface-950 shadow-xl shadow-surface-900/10 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0 dark:shadow-black/40',
        'data-slot': 'scheduler-context-menu-ui',
        '[attr.aria-label]': 'ariaLabel()'
    },
    exportAs: 'pSchedulerContextMenuUI'
})
export class SchedulerContextMenuUI {
    private readonly context = inject(SCHEDULER_CONTEXT_MENU_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | null | undefined>(undefined);
    readonly date = input<Date | null | undefined>(undefined);
    readonly items = input<SchedulerContextMenuUIItem[] | undefined>(undefined);
    readonly close = input<(() => void) | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event ?? null));
    readonly computedDate = computed(() => inputFallback(this.date(), this.context?.().date ?? null));
    readonly computedItems = computed<SchedulerContextMenuUIItem[]>(() => inputFallback(this.items(), (this.context?.().items ?? []) as SchedulerContextMenuUIItem[]));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly ariaLabel = computed(() => `${this.computedEvent() ? 'Event' : this.computedDate() ? 'Date' : 'Scheduler'}: ${this.computedEvent()?.title ?? this.computedDate()?.toLocaleDateString() ?? 'Actions'}`);

    activate(item: SchedulerContextMenuUIItem): void {
        if (item.disabled || item.separator) return;

        (item.action ?? item.command)?.();
        this.closeCallback()?.();
    }
}
