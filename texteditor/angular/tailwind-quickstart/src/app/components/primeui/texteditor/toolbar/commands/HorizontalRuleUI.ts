import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Minus } from '@primeicons/angular/minus';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'horizontal-rule-ui',
    imports: [Minus],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            aria-label="Horizontal rule"
            title="Horizontal Rule"
            (click)="ctx.commands().insertHorizontalRule()"
        >
            <svg data-p-icon="minus" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HorizontalRuleUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
