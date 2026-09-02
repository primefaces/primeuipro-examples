import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Refresh } from '@primeicons/angular/refresh';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'redo-ui',
    imports: [Refresh],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Redo" title="Redo" (click)="ctx.commands().redo()">
            <svg data-p-icon="refresh" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class RedoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
