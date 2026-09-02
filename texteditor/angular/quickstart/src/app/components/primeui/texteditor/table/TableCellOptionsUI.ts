import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Eraser } from '@primeicons/angular/eraser';
import { Grid2 } from '@primeicons/angular/grid-2';
import { Palette } from '@primeicons/angular/palette';
import { Square } from '@primeicons/angular/square';
import { TABLE_CELL_MENU_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'table-cell-options-ui',
    imports: [AlignLeft, ChevronRight, Eraser, Grid2, Palette, Square],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().clearContents()">
                <svg data-p-icon="eraser" class="text-editor-menu-item-icon"></svg>
                <span>Clear Contents</span>
            </button>
            <button role="menuitem" type="button" class="text-editor-menu-item" [disabled]="!ctx.isMultiCellSelected()" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().mergeCells()">
                <svg data-p-icon="square" class="text-editor-menu-item-icon"></svg>
                <span>Merge Cells</span>
            </button>
            <button role="menuitem" type="button" class="text-editor-menu-item" [disabled]="!ctx.isCellMerged()" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().splitCell()">
                <svg data-p-icon="grid-2" class="text-editor-menu-item-icon"></svg>
                <span>Split Cells</span>
            </button>
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" type="button" class="text-editor-menu-item" (mouseenter)="ctx.submenu.open('color', $any($event.currentTarget))">
                <svg data-p-icon="palette" class="text-editor-menu-item-icon"></svg>
                <span>Color</span>
                <svg data-p-icon="chevron-right" class="text-editor-menu-item-submenu-icon"></svg>
            </button>
            <button role="menuitem" type="button" class="text-editor-menu-item" (mouseenter)="ctx.submenu.open('alignment', $any($event.currentTarget))">
                <svg data-p-icon="align-left" class="text-editor-menu-item-icon"></svg>
                <span>Alignment</span>
                <svg data-p-icon="chevron-right" class="text-editor-menu-item-submenu-icon"></svg>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableCellOptionsUI {
    readonly ctx = inject(TABLE_CELL_MENU_CONTEXT);
}
