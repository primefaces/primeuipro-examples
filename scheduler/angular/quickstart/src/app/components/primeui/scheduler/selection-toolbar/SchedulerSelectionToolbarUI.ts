import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_SELECTION_TOOLBAR_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { Button } from 'primeng/button';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-selection-toolbar-ui',
    imports: [Button],
    standalone: true,
    template: `
        <div class="scheduler-selection-toolbar-ui-summary">
            <span class="scheduler-selection-toolbar-ui-count">{{ computedSelectedCountLabel() }}</span>
            @if (selectedEventsText()) {
                <span class="scheduler-selection-toolbar-ui-events">{{ selectedEventsText() }}</span>
            }
        </div>
        <div class="scheduler-selection-toolbar-ui-actions">
            <p-button class="scheduler-selection-toolbar-ui-select-all" size="small" [text]="true" label="Select all" (onClick)="selectAll()" />
            <p-button class="scheduler-selection-toolbar-ui-invert" size="small" [text]="true" label="Invert" (onClick)="invertSelection()" />
            <p-button class="scheduler-selection-toolbar-ui-clear" size="small" severity="secondary" [outlined]="true" [label]="computedClearLabel()" (onClick)="clearSelection()" />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-selection-toolbar-ui',
        'data-slot': 'scheduler-selection-toolbar-ui',
        '[attr.data-selection-mode]': 'computedSelectionMode()',
        '[attr.data-selection-active]': 'computedSelectionModeActive() ? "" : null',
        '[style.display]': 'computedSelectedCount() > 0 ? null : "none"'
    },
    exportAs: 'pSchedulerSelectionToolbarUI'
})
export class SchedulerSelectionToolbarUI {
    private readonly context = inject(SCHEDULER_SELECTION_TOOLBAR_CONTEXT, { optional: true });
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

        if (titles.length < 3) return titles.join(' and ');

        return `${titles[0]}, ${titles[1]} +${titles.length - 2} more`;
    });

    selectAll(): void {
        this.context?.().selectAll();
    }

    invertSelection(): void {
        this.context?.().invertSelection();
    }

    clearSelection(): void {
        this.context?.().clearSelection();
    }
}
