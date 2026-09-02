import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Clipboard } from '@primeicons/angular/clipboard';
import { Copy } from '@primeicons/angular/copy';
import { Palette } from '@primeicons/angular/palette';
import { Sync } from '@primeicons/angular/sync';
import { Trash } from '@primeicons/angular/trash';
import { BLOCK_MENU_CONTEXT } from '@primeui/angular-texteditor';

const blockTypeLabels: Record<string, string> = {
    text: 'Text',
    'heading:1': 'Heading 1',
    'heading:2': 'Heading 2',
    'heading:3': 'Heading 3',
    blockquote: 'Quote',
    code_block: 'Code',
    bullet_list: 'Bullet List',
    ordered_list: 'Numbered List',
    check_list: 'Checklist',
    horizontal_rule: 'Divider',
    table: 'Table',
    image: 'Image'
};

@Component({
    selector: 'block-menu-ui',
    imports: [ChevronRight, Clipboard, Copy, Palette, Sync, Trash],
    standalone: true,
    template: `
        <div role="menu" [attr.aria-label]="label()" class="text-editor-menu-content">
            <span class="text-editor-menu-category">{{ label() }}</span>
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" type="button" aria-haspopup="menu" [attr.aria-expanded]="ctx.submenu.active() === 'turnInto'" class="text-editor-menu-item" (mouseenter)="ctx.submenu.open('turnInto', $any($event.currentTarget))">
                <svg data-p-icon="sync" class="text-editor-menu-item-icon"></svg>
                <span>Turn Into</span>
                <svg data-p-icon="chevron-right" class="text-editor-menu-item-submenu-icon"></svg>
            </button>
            <button role="menuitem" type="button" aria-haspopup="menu" [attr.aria-expanded]="ctx.submenu.active() === 'color'" class="text-editor-menu-item" (mouseenter)="ctx.submenu.open('color', $any($event.currentTarget))">
                <svg data-p-icon="palette" class="text-editor-menu-item-icon"></svg>
                <span>Color</span>
                <svg data-p-icon="chevron-right" class="text-editor-menu-item-submenu-icon"></svg>
            </button>
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" type="button" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().duplicate()">
                <svg data-p-icon="copy" class="text-editor-menu-item-icon"></svg>
                <span>Duplicate</span>
            </button>
            <button role="menuitem" type="button" class="text-editor-menu-item" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().copyToClipboard()">
                <svg data-p-icon="clipboard" class="text-editor-menu-item-icon"></svg>
                <span>Copy to Clipboard</span>
            </button>
            <span role="separator" class="text-editor-menu-separator"></span>
            <button role="menuitem" type="button" class="text-editor-menu-item text-editor-menu-item-danger" (mouseenter)="ctx.submenu.close()" (click)="ctx.commands().deleteBlock()">
                <svg data-p-icon="trash" class="text-editor-menu-item-icon"></svg>
                <span>Delete</span>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BlockMenuUI {
    readonly ctx = inject(BLOCK_MENU_CONTEXT);
    readonly label = computed(() => blockTypeLabels[this.ctx.blockType()] ?? this.ctx.blockType());
}
