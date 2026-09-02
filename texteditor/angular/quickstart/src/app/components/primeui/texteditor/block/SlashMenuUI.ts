import { ChangeDetectionStrategy, Component, input, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { HorizontalRule } from '@primeicons/angular/horizontal-rule';
import { Image } from '@primeicons/angular/image';
import { List } from '@primeicons/angular/list';
import { ListCheck } from '@primeicons/angular/list-check';
import { ListOl } from '@primeicons/angular/list-ol';
import { Paperclip } from '@primeicons/angular/paperclip';
import { Table } from '@primeicons/angular/table';
import { Text } from '@primeicons/angular/text';
import { SLASH_MENU_CONTEXT, TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'block-slash-menu-ui',
    imports: [BlockQuote, Code, Heading1, Heading2, Heading3, HorizontalRule, Image, List, ListCheck, ListOl, Paperclip, Table, Text],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().text()">
                <svg data-p-icon="text" class="text-editor-menu-item-icon"></svg>
                <span>Text</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().heading(1)">
                <svg data-p-icon="heading-1" class="text-editor-menu-item-icon"></svg>
                <span>Heading 1</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().heading(2)">
                <svg data-p-icon="heading-2" class="text-editor-menu-item-icon"></svg>
                <span>Heading 2</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().heading(3)">
                <svg data-p-icon="heading-3" class="text-editor-menu-item-icon"></svg>
                <span>Heading 3</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().bulletList()">
                <svg data-p-icon="list" class="text-editor-menu-item-icon"></svg>
                <span>Bullet List</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().orderedList()">
                <svg data-p-icon="list-ol" class="text-editor-menu-item-icon"></svg>
                <span>Numbered List</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().checkList()">
                <svg data-p-icon="list-check" class="text-editor-menu-item-icon"></svg>
                <span>Check List</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().blockquote()">
                <svg data-p-icon="block-quote" class="text-editor-menu-item-icon"></svg>
                <span>Blockquote</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().code()">
                <svg data-p-icon="code" class="text-editor-menu-item-icon"></svg>
                <span>Code Block</span>
            </button>
            <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().divider()">
                <svg data-p-icon="horizontal-rule" class="text-editor-menu-item-icon"></svg>
                <span>Divider</span>
            </button>
            @if (mode() === 'full') {
                <button role="option" type="button" class="text-editor-menu-item" [disabled]="root.state().hasImageUploadPlaceholder" (click)="slash.commands().uploadImages()">
                    <svg data-p-icon="image" class="text-editor-menu-item-icon"></svg>
                    <span>Image</span>
                </button>
                <button role="option" type="button" class="text-editor-menu-item" [disabled]="root.state().hasDocumentUploadPlaceholder" (click)="slash.commands().uploadDocuments()">
                    <svg data-p-icon="paperclip" class="text-editor-menu-item-icon"></svg>
                    <span>Document</span>
                </button>
                <button role="option" type="button" class="text-editor-menu-item" (click)="slash.commands().table()">
                    <svg data-p-icon="table" class="text-editor-menu-item-icon"></svg>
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
    readonly root = inject(TEXT_EDITOR_CONTEXT);
}
