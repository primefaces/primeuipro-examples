import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Table } from '@primeicons/angular/table';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'table-ui',
    imports: [Table],
    standalone: true,
    template: `
        <button type="button" class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Insert table" title="Insert Table" (click)="ctx.commands().table()">
            <svg data-p-icon="table" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
