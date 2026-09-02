import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Plus } from '@primeicons/angular/plus';
import { TABLE_CONTROLS_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'table-controls-ui',
    imports: [Plus],
    standalone: true,
    template: `
        @if (ctx.position(); as position) {
            @if (position.isLastColumn) {
                <button
                    type="button"
                    class="text-editor-table-control"
                    aria-label="Add column"
                    [style.left.px]="position.tableRect.right + 4"
                    [style.top.px]="position.tableRect.top"
                    [style.height.px]="position.tableRect.height"
                    (mousedown)="$event.preventDefault()"
                    (click)="ctx.commands.addColumn()"
                >
                    <svg data-p-icon="plus" class="text-editor-table-control-icon"></svg>
                </button>
            }
            @if (position.isLastRow) {
                <button
                    type="button"
                    class="text-editor-table-control"
                    aria-label="Add row"
                    [style.left.px]="position.tableRect.left"
                    [style.top.px]="position.tableRect.bottom + 4"
                    [style.width.px]="position.tableRect.width"
                    (mousedown)="$event.preventDefault()"
                    (click)="ctx.commands.addRow()"
                >
                    <svg data-p-icon="plus" class="text-editor-table-control-icon"></svg>
                </button>
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableControlsUI {
    readonly ctx = inject(TABLE_CONTROLS_CONTEXT);
}
