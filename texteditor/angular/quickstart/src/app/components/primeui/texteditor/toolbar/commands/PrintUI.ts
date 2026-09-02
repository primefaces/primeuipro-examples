import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Print } from '@primeicons/angular/print';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'print-ui',
    imports: [Print],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Print" title="Print" (click)="ctx.commands().print()">
            <svg data-p-icon="print" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class PrintUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
