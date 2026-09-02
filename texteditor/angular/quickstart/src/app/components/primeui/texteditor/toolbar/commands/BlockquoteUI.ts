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
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().blockquote"
            [attr.aria-pressed]="ctx.state().blockquote"
            aria-label="Blockquote"
            title="Blockquote"
            (click)="ctx.commands().blockquote()"
        >
            <svg data-p-icon="block-quote" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BlockquoteUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
