import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { ArrowDown } from '@primeicons/angular/arrow-down';
import { ArrowUp } from '@primeicons/angular/arrow-up';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { ChevronUp } from '@primeicons/angular/chevron-up';
import { Copy } from '@primeicons/angular/copy';
import { Palette } from '@primeicons/angular/palette';
import { Times } from '@primeicons/angular/times';
import { Trash } from '@primeicons/angular/trash';
import { TABLE_ROW_MENU_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'table-row-options-ui',
    imports: [AlignLeft, ArrowDown, ArrowUp, ChevronDown, ChevronRight, ChevronUp, Copy, Palette, Times, Trash],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertBefore()">
                <svg data-p-icon="arrow-up" class="text-editor-menu-item-icon"></svg>
                <span>Insert Before</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertAfter()">
                <svg data-p-icon="arrow-down" class="text-editor-menu-item-icon"></svg>
                <span>Insert After</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" [disabled]="ctx.rowIndex() === 0" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveUp()">
                <svg data-p-icon="chevron-up" class="text-editor-menu-item-icon"></svg>
                <span>Move Up</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" [disabled]="ctx.rowIndex() === ctx.rowCount() - 1" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveDown()">
                <svg data-p-icon="chevron-down" class="text-editor-menu-item-icon"></svg>
                <span>Move Down</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().duplicate()">
                <svg data-p-icon="copy" class="text-editor-menu-item-icon"></svg>
                <span>Duplicate</span>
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
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" class="text-editor-menu-item text-editor-menu-item-danger" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().delete()">
                <svg data-p-icon="trash" class="text-editor-menu-item-icon"></svg>
                <span>Delete Row</span>
            </button>
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" class="text-editor-menu-item text-editor-menu-item-danger" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().deleteTable()">
                <svg data-p-icon="times" class="text-editor-menu-item-icon"></svg>
                <span>Delete Table</span>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableRowOptionsUI {
    readonly ctx = inject(TABLE_ROW_MENU_CONTEXT);
}
