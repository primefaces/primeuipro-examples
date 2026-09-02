import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Highlighter } from '@primeicons/angular/highlighter';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'highlight-ui',
    imports: [Highlighter],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().highlight" [attr.aria-pressed]="ctx.state().highlight" aria-label="Highlight" title="Highlight" (click)="ctx.commands().highlight()">
            <svg data-p-icon="highlighter" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HighlightUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
