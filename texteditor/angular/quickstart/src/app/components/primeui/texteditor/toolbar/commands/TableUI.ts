import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Table } from '@primeicons/angular/table';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'table-ui',
    imports: [Table],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Insert table" title="Insert Table" (click)="ctx.commands().table()">
            <svg data-p-icon="table" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
