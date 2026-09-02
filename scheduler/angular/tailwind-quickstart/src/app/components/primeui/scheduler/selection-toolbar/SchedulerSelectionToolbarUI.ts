import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_SELECTION_TOOLBAR_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-selection-toolbar-ui',
    standalone: true,
    template: `
        <div class="min-w-0">
            <span class="block truncate font-bold text-surface-900 dark:text-surface-0">{{ computedSelectedCountLabel() }}</span>
            @if (selectedEventsText()) {
                <span class="block truncate text-xs text-surface-600 dark:text-surface-300">{{ selectedEventsText() }}</span>
            }
        </div>
        <div class="flex shrink-0 flex-wrap justify-end gap-1.5">
            <button class="rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" type="button" (click)="selectAll()">Select all</button>
            <button class="rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" type="button" (click)="invertSelection()">Invert</button>
            <button
                class="rounded-md border border-surface-300 bg-white px-2 py-1 text-xs font-semibold text-surface-700 hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:border-surface-700 dark:bg-surface-900 dark:text-surface-200 dark:hover:bg-surface-800"
                type="button"
                (click)="clearSelection()"
            >
                {{ computedClearLabel() }}
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'flex min-w-0 items-center justify-between gap-3 rounded-md border border-primary/25 bg-primary/10 px-3 py-2 text-sm',
        'data-slot': 'scheduler-selection-toolbar-ui',
        '[attr.data-selection-mode]': 'computedSelectionMode()',
        '[attr.data-selection-active]': 'computedSelectionModeActive() ? "" : null',
        '[style.display]': 'computedSelectedCount() ? null : "none"'
    },
    exportAs: 'pSchedulerSelectionToolbarUI'
})
export class SchedulerSelectionToolbarUI {
    readonly context = inject(SCHEDULER_SELECTION_TOOLBAR_CONTEXT, { optional: true });
    readonly selectedEvents = input<SchedulerEventModel[] | undefined>(undefined);
    readonly selectedCount = input<number | undefined>(undefined);
    readonly selectedCountLabel = input<string | undefined>(undefined);
    readonly clearLabel = input<string | undefined>(undefined);
    readonly selectionMode = input<string | undefined>(undefined);
    readonly selectionModeActive = input<boolean | undefined>(undefined);
    readonly computedSelectedEvents = computed(() => inputFallback(this.selectedEvents(), this.context?.().selectedEvents ?? []));
    readonly computedSelectedCount = computed(() => inputFallback(this.selectedCount(), this.context?.().selectedCount ?? 0));
    readonly computedSelectedCountLabel = computed(() => inputFallback(this.selectedCountLabel(), this.context?.().selectedCountLabel ?? `${this.computedSelectedCount()} selected`));
    readonly computedClearLabel = computed(() => inputFallback(this.clearLabel(), this.context?.().clearLabel ?? 'Clear selection'));
    readonly computedSelectionMode = computed(() => inputFallback(this.selectionMode(), this.context?.().selectionMode ?? 'none'));
    readonly computedSelectionModeActive = computed(() => inputFallback(this.selectionModeActive(), this.context?.().selectionModeActive ?? false));
    readonly selectedEventsText = computed(() => {
        const titles = this.computedSelectedEvents()
            .map((event) => event.title)
            .filter(Boolean);

        if (titles.length === 0) {
            const totalEvents = this.context?.().totalEvents ?? 0;

            return totalEvents > 0 ? `${totalEvents} total events` : '';
        }

        if (titles.length === 1) return titles[0];

        if (titles.length === 2) return `${titles[0]} and ${titles[1]}`;

        return `${titles[0]}, ${titles[1]} +${titles.length - 2} more`;
    });

    selectAll(): void {
        this.context?.()?.selectAll();
    }

    invertSelection(): void {
        this.context?.()?.invertSelection();
    }

    clearSelection(): void {
        this.context?.()?.clearSelection();
    }
}
