import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { SCHEDULER_RESOURCE_HEADER_CONTEXT } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-resource-header-ui',
    standalone: true,
    template: '<span class="scheduler-resource-header-ui-title">{{ computedContent() }}</span>',
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'scheduler-resource-header-ui', 'data-slot': 'scheduler-resource-header-ui' },
    exportAs: 'pSchedulerResourceHeaderUI'
})
export class SchedulerResourceHeaderUI {
    private readonly context = inject(SCHEDULER_RESOURCE_HEADER_CONTEXT, { optional: true });
    readonly content = input<string | undefined>(undefined);
    readonly computedContent = computed(() => inputFallback(this.content(), this.context?.().content ?? ''));
}
