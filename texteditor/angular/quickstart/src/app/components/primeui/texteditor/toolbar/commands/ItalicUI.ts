import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Italic } from '@primeicons/angular/italic';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'italic-ui',
    imports: [Italic],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().italic" [attr.aria-pressed]="ctx.state().italic" aria-label="Italic" title="Italic" (click)="ctx.commands().italic()">
            <svg data-p-icon="italic" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ItalicUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
