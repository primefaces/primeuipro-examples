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

@Component({
    selector: 'table-column-options-ui',
    imports: [AlignLeft, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Copy, Palette, Trash],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertBefore()">
                <svg data-p-icon="arrow-left" class="text-editor-menu-item-icon"></svg>
                <span>Insert Before</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().insertAfter()">
                <svg data-p-icon="arrow-right" class="text-editor-menu-item-icon"></svg>
                <span>Insert After</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" [disabled]="ctx.colIndex() === 0" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveLeft()">
                <svg data-p-icon="chevron-left" class="text-editor-menu-item-icon"></svg>
                <span>Move Left</span>
            </button>
            <button role="menuitem" class="text-editor-menu-item" [disabled]="ctx.colIndex() === ctx.colCount() - 1" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().moveRight()">
                <svg data-p-icon="chevron-right" class="text-editor-menu-item-icon"></svg>
                <span>Move Right</span>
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
                <span>Delete Column</span>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableColumnOptionsUI {
    readonly ctx = inject(TABLE_COLUMN_MENU_CONTEXT);
}
