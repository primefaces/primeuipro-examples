import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Eraser } from '@primeicons/angular/eraser';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'clear-formatting-ui',
    imports: [Eraser],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [disabled]="!ctx.state().hasSelection" aria-label="Clear formatting" title="Clear Formatting" (click)="ctx.commands().clearFormatting()">
            <svg data-p-icon="eraser" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ClearFormattingUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
