import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Eraser } from '@primeicons/angular/eraser';
import { Palette } from '@primeicons/angular/palette';
import { Stop } from '@primeicons/angular/stop';
import { ThLarge } from '@primeicons/angular/th-large';
import { TABLE_CELL_MENU_CONTEXT } from '@primeui/angular-texteditor';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DISABLED = 'disabled:opacity-60 disabled:pointer-events-none';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';
const SUBMENU_ICON = 'size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]';

@Component({
    selector: 'table-cell-options-ui',
    imports: [AlignLeft, ChevronRight, Eraser, Palette, Stop, ThLarge],
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().clearContents()">
                <svg data-p-icon="eraser" [class]="ICON"></svg>
                <span>Clear Contents</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM + ' ' + ITEM_DISABLED" [disabled]="!ctx.isMultiCellSelected()" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().mergeCells()">
                <svg data-p-icon="stop" [class]="ICON"></svg>
                <span>Merge Cells</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM + ' ' + ITEM_DISABLED" [disabled]="!ctx.isCellMerged()" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().splitCell()">
                <svg data-p-icon="th-large" [class]="ICON"></svg>
                <span>Split Cells</span>
            </button>
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.open('color', $any($event.currentTarget))">
                <svg data-p-icon="palette" [class]="ICON"></svg>
                <span>Color</span>
                <svg data-p-icon="chevron-right" [class]="SUBMENU_ICON"></svg>
            </button>
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.open('alignment', $any($event.currentTarget))">
                <svg data-p-icon="align-left" [class]="ICON"></svg>
                <span>Alignment</span>
                <svg data-p-icon="chevron-right" [class]="SUBMENU_ICON"></svg>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableCellOptionsUI {
    readonly ctx = inject(TABLE_CELL_MENU_CONTEXT);
    readonly ITEM = ITEM;
    readonly ITEM_DISABLED = ITEM_DISABLED;
    readonly ICON = ICON;
    readonly SUBMENU_ICON = SUBMENU_ICON;
}
