import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Replay } from '@primeicons/angular/replay';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'undo-ui',
    imports: [Replay],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Undo" title="Undo" (click)="ctx.commands().undo()">
            <svg data-p-icon="replay" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class UndoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
