import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { ArrowLeft } from '@primeicons/angular/arrow-left';
import { ArrowRight } from '@primeicons/angular/arrow-right';
import { ChevronLeft } from '@primeicons/angular/chevron-left';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Copy } from '@primeicons/angular/copy';
import { Palette } from '@primeicons/angular/palette';
import { Trash } from '@primeicons/angular/trash';
import { TABLE_COLUMN_MENU_CONTEXT } from '@primeui/angular-texteditor';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DANGER = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ITEM_DISABLED = 'disabled:opacity-60 disabled:pointer-events-none';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';
const SUBMENU_ICON = 'size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]';

@Component({
    selector: 'table-column-options-ui',
    imports: [AlignLeft, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Copy, Palette, Trash],
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertBefore()">
                <svg data-p-icon="arrow-left" [class]="ICON"></svg>
                <span>Insert Before</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertAfter()">
                <svg data-p-icon="arrow-right" [class]="ICON"></svg>
                <span>Insert After</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM + ' ' + ITEM_DISABLED" [disabled]="ctx.colIndex() === 0" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveLeft()">
                <svg data-p-icon="chevron-left" [class]="ICON"></svg>
                <span>Move Left</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM + ' ' + ITEM_DISABLED" [disabled]="ctx.colIndex() === ctx.colCount() - 1" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveRight()">
                <svg data-p-icon="chevron-right" [class]="ICON"></svg>
                <span>Move Right</span>
            </button>
            <button role="menuitem" type="button" [class]="ITEM" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().duplicate()">
                <svg data-p-icon="copy" [class]="ICON"></svg>
                <span>Duplicate</span>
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
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <button role="menuitem" type="button" [class]="ITEM_DANGER" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().delete()">
                <svg data-p-icon="trash" [class]="ICON"></svg>
                <span>Delete Column</span>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableColumnOptionsUI {
    readonly ctx = inject(TABLE_COLUMN_MENU_CONTEXT);
    readonly ITEM = ITEM;
    readonly ITEM_DANGER = ITEM_DANGER;
    readonly ITEM_DISABLED = ITEM_DISABLED;
    readonly ICON = ICON;
    readonly SUBMENU_ICON = SUBMENU_ICON;
}
