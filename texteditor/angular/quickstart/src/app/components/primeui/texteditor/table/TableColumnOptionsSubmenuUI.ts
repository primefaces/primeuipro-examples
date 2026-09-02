import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { TABLE_COLUMN_MENU_CONTEXT } from '@primeui/angular-texteditor';
import { AlignmentSubmenuUI } from './AlignmentSubmenuUI';
import { ColorSubmenuUI } from './ColorSubmenuUI';

@Component({
    selector: 'table-column-options-submenu-ui',
    imports: [AlignmentSubmenuUI, ColorSubmenuUI],
    standalone: true,
    template: `
        @if (ctx.submenu.active() === 'color') {
            <table-color-submenu-ui [commands]="ctx.commands()" />
        }
        @if (ctx.submenu.active() === 'alignment') {
            <alignment-submenu-ui [commands]="ctx.commands()" />
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TableColumnOptionsSubmenuUI {
    readonly ctx = inject(TABLE_COLUMN_MENU_CONTEXT);
}
