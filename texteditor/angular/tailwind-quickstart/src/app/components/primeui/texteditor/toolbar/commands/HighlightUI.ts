import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Highlighter } from '@primeicons/angular/highlighter';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'highlight-ui',
    imports: [Highlighter],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().highlight"
            [class.dark:bg-zinc-600]="ctx.state().highlight"
            [attr.aria-pressed]="ctx.state().highlight"
            aria-label="Highlight"
            title="Highlight"
            (click)="ctx.commands().highlight()"
        >
            <svg data-p-icon="highlighter" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HighlightUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
