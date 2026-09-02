import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { PIcon } from '@primeicons/angular/p-icon';
import { SCHEDULER_CONTEXT_MENU_CONTEXT, type SchedulerContextMenuItem, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

export interface SchedulerContextMenuUIItem extends SchedulerContextMenuItem {
    icon?: string;
    separator?: boolean;
    disabled?: boolean;
    command?: () => void;
}

@Component({
    selector: 'p-scheduler-context-menu-ui',
    imports: [PIcon],
    standalone: true,
    template: `
        <div class="scheduler-overlay-ui-menu-list">
            @for (item of computedItems(); track item.id) {
                @if (item.separator) {
                    <div class="scheduler-overlay-ui-menu-separator" role="separator"></div>
                } @else {
                    <button class="scheduler-overlay-ui-menu-item" type="button" role="menuitem" [disabled]="item.disabled" (click)="activate(item)">
                        @if (item.icon) {
                            <svg pIcon [pIcon]="item.icon" size="16" aria-hidden="true"></svg>
                        }
                        <span class="scheduler-overlay-ui-menu-label">{{ item.label }}</span>
                    </button>
                }
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-overlay-ui scheduler-overlay-ui-context-menu',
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
    readonly resolvedDate = computed(() => inputFallback(this.date(), this.context?.().date ?? null));
    readonly computedItems = computed<SchedulerContextMenuUIItem[]>(() => inputFallback(this.items(), (this.context?.().items ?? []) as SchedulerContextMenuUIItem[]));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly ariaLabel = computed(() => `${this.computedEvent() ? 'Event' : this.resolvedDate() ? 'Date' : 'Scheduler'}: ${this.computedEvent()?.title ?? this.resolvedDate()?.toLocaleDateString() ?? 'Actions'}`);

    activate(item: SchedulerContextMenuUIItem): void {
        if (item.disabled || item.separator) return;

        (item.action ?? item.command)?.();
        this.closeCallback()?.();
    }
}
