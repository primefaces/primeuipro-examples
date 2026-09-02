import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Plus } from '@primeicons/angular/plus';
import { TABLE_CONTROLS_CONTEXT } from '@primeui/angular-texteditor';

const BTN = 'absolute inline-flex items-center justify-center size-5 rounded bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 cursor-pointer shadow-sm hover:bg-slate-50 dark:hover:bg-zinc-700 p-0';
const ICON = 'size-3 text-slate-500 dark:text-zinc-400';

@Component({
    selector: 'table-controls-ui',
    imports: [Plus],
    standalone: true,
    template: `
        @if (ctx.position(); as position) {
            @if (position.isLastColumn) {
                <button
                    type="button"
                    [class]="BTN"
                    aria-label="Add column"
                    [style.left.px]="position.tableRect.right + 4"
                    [style.top.px]="position.cellRect.top + position.cellRect.height / 2 - 10"
                    (mousedown)="$event.preventDefault()"
                    (click)="ctx.commands.addColumn()"
                >
                    <svg data-p-icon="plus" [class]="ICON"></svg>
                </button>
            }
            @if (position.isLastRow) {
                <button
                    type="button"
                    [class]="BTN"
                    aria-label="Add row"
                    [style.left.px]="position.cellRect.left + position.cellRect.width / 2 - 10"
                    [style.top.px]="position.tableRect.bottom + 4"
                    (mousedown)="$event.preventDefault()"
                    (click)="ctx.commands.addRow()"
                >
                    <svg data-p-icon="plus" [class]="ICON"></svg>
                </button>
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableControlsUI {
    readonly ctx = inject(TABLE_CONTROLS_CONTEXT);
    readonly BTN = BTN;
    readonly ICON = ICON;
}
