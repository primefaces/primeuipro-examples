import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { CheckSquare } from '@primeicons/angular/check-square';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { List } from '@primeicons/angular/list';
import { ListCheck } from '@primeicons/angular/list-check';
import { Pencil } from '@primeicons/angular/pencil';
import { BLOCK_MENU_CONTEXT } from '@primeui/angular-texteditor';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

@Component({
    selector: 'block-turn-into-submenu-ui',
    imports: [BlockQuote, CheckSquare, Code, Heading1, Heading2, Heading3, List, ListCheck, Pencil],
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.text()">
                <svg data-p-icon="pencil" [class]="ICON"></svg>
                <span>Text</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.heading1()">
                <svg data-p-icon="heading-1" [class]="ICON"></svg>
                <span>Heading 1</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.heading2()">
                <svg data-p-icon="heading-2" [class]="ICON"></svg>
                <span>Heading 2</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.heading3()">
                <svg data-p-icon="heading-3" [class]="ICON"></svg>
                <span>Heading 3</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.bulletList()">
                <svg data-p-icon="list" [class]="ICON"></svg>
                <span>Bullet List</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.orderedList()">
                <svg data-p-icon="list-check" [class]="ICON"></svg>
                <span>Numbered List</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.checkList()">
                <svg data-p-icon="check-square" [class]="ICON"></svg>
                <span>Check List</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.blockquote()">
                <svg data-p-icon="block-quote" [class]="ICON"></svg>
                <span>Blockquote</span>
            </button>
            <button type="button" role="menuitem" [class]="ITEM" (click)="ctx.commands().turnInto.codeBlock()">
                <svg data-p-icon="code" [class]="ICON"></svg>
                <span>Code Block</span>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TurnIntoSubmenuUI {
    readonly ctx = inject(BLOCK_MENU_CONTEXT);
    readonly ITEM = ITEM;
    readonly ICON = ICON;
}
