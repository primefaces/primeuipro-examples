import { ChangeDetectionStrategy, Component, input, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { CheckSquare } from '@primeicons/angular/check-square';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { Image } from '@primeicons/angular/image';
import { List } from '@primeicons/angular/list';
import { ListCheck } from '@primeicons/angular/list-check';
import { Minus } from '@primeicons/angular/minus';
import { Paperclip } from '@primeicons/angular/paperclip';
import { Pencil } from '@primeicons/angular/pencil';
import { Table } from '@primeicons/angular/table';
import { SLASH_MENU_CONTEXT, TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

@Component({
    selector: 'block-slash-menu-ui',
    imports: [BlockQuote, CheckSquare, Code, Heading1, Heading2, Heading3, Image, List, ListCheck, Minus, Paperclip, Pencil, Table],
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().text()">
                <svg data-p-icon="pencil" [class]="ICON"></svg>
                <span>Text</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().heading(1)">
                <svg data-p-icon="heading-1" [class]="ICON"></svg>
                <span>Heading 1</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().heading(2)">
                <svg data-p-icon="heading-2" [class]="ICON"></svg>
                <span>Heading 2</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().heading(3)">
                <svg data-p-icon="heading-3" [class]="ICON"></svg>
                <span>Heading 3</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().bulletList()">
                <svg data-p-icon="list" [class]="ICON"></svg>
                <span>Bullet List</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().orderedList()">
                <svg data-p-icon="list-check" [class]="ICON"></svg>
                <span>Numbered List</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().checkList()">
                <svg data-p-icon="check-square" [class]="ICON"></svg>
                <span>Check List</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().blockquote()">
                <svg data-p-icon="block-quote" [class]="ICON"></svg>
                <span>Blockquote</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().code()">
                <svg data-p-icon="code" [class]="ICON"></svg>
                <span>Code Block</span>
            </button>
            <button type="button" role="option" [class]="ITEM" (click)="slash.commands().divider()">
                <svg data-p-icon="minus" [class]="ICON"></svg>
                <span>Divider</span>
            </button>
            @if (mode() === 'full') {
                <button type="button" [class]="ITEM + ' disabled:opacity-40 disabled:pointer-events-none'" [disabled]="ctx.state().hasImageUploadPlaceholder" (click)="slash.commands().uploadImages()">
                    <svg data-p-icon="image" [class]="ICON"></svg>
                    <span>Image</span>
                </button>
                <button type="button" [class]="ITEM + ' disabled:opacity-40 disabled:pointer-events-none'" [disabled]="ctx.state().hasDocumentUploadPlaceholder" (click)="slash.commands().uploadDocuments()">
                    <svg data-p-icon="paperclip" [class]="ICON"></svg>
                    <span>Document</span>
                </button>
                <button type="button" [class]="ITEM" (click)="slash.commands().table()">
                    <svg data-p-icon="table" [class]="ICON"></svg>
                    <span>Table</span>
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SlashMenuUI {
    readonly mode = input<'simple' | 'full'>('simple');
    readonly slash = inject(SLASH_MENU_CONTEXT);
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly ITEM = ITEM;
    readonly ICON = ICON;
}
