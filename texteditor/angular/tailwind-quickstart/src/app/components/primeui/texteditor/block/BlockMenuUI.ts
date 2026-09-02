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
        <div class="flex flex-col py-1 min-w-40">
            <span class="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">{{ label() }}</span>
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <button
                type="button"
                role="menuitem"
                class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                (mouseenter)="ctx.submenu.open('turnInto', $any($event.currentTarget))"
            >
                <svg data-p-icon="sync" class="size-3.5 text-slate-500 dark:text-zinc-400"></svg>
                <span>Turn Into</span>
                <svg data-p-icon="chevron-right" class="size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]"></svg>
            </button>
            <button
                type="button"
                role="menuitem"
                class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                (mouseenter)="ctx.submenu.open('color', $any($event.currentTarget))"
            >
                <svg data-p-icon="palette" class="size-3.5 text-slate-500 dark:text-zinc-400"></svg>
                <span>Color</span>
                <svg data-p-icon="chevron-right" class="size-3 ms-auto text-slate-400 dark:text-zinc-500 rtl:scale-x-[-1]"></svg>
            </button>
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <button
                type="button"
                role="menuitem"
                class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                (mouseenter)="ctx.submenu.close()"
                (click)="ctx.commands().duplicate()"
            >
                <svg data-p-icon="copy" class="size-3.5 text-slate-500 dark:text-zinc-400"></svg>
                <span>Duplicate</span>
            </button>
            <button
                type="button"
                role="menuitem"
                class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                (mouseenter)="ctx.submenu.close()"
                (click)="ctx.commands().copyToClipboard()"
            >
                <svg data-p-icon="clipboard" class="size-3.5 text-slate-500 dark:text-zinc-400"></svg>
                <span>Copy to Clipboard</span>
            </button>
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <button
                type="button"
                role="menuitem"
                class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                (mouseenter)="ctx.submenu.close()"
                (click)="ctx.commands().deleteBlock()"
            >
                <svg data-p-icon="trash" class="size-3.5 text-slate-500 dark:text-zinc-400"></svg>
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
