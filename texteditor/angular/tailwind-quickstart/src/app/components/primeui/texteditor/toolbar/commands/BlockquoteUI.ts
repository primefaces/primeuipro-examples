import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'blockquote-ui',
    imports: [BlockQuote],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().blockquote"
            [class.dark:bg-zinc-600]="ctx.state().blockquote"
            [attr.aria-pressed]="ctx.state().blockquote"
            aria-label="Blockquote"
            title="Blockquote"
            (click)="ctx.commands().blockquote()"
        >
            <svg data-p-icon="block-quote" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BlockquoteUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
