import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { Check } from '@primeicons/angular/check';
import { CheckSquare } from '@primeicons/angular/check-square';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { List } from '@primeicons/angular/list';
import { ListOl } from '@primeicons/angular/list-ol';
import { Text } from '@primeicons/angular/text';
import { BLOCK_MENU_CONTEXT } from '@primeui/angular-texteditor';

interface Item {
    icon: string;
    label: string;
    type: string;
    action: () => void;
}

@Component({
    selector: 'block-turn-into-submenu-ui',
    imports: [BlockQuote, Check, CheckSquare, Code, Heading1, Heading2, Heading3, List, ListOl, Text],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            @for (item of items(); track item.type) {
                <button role="menuitem" type="button" class="text-editor-menu-item" (click)="item.action()">
                    @switch (item.icon) {
                        @case ('text') {
                            <svg data-p-icon="text" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('heading-1') {
                            <svg data-p-icon="heading-1" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('heading-2') {
                            <svg data-p-icon="heading-2" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('heading-3') {
                            <svg data-p-icon="heading-3" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('list') {
                            <svg data-p-icon="list" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('list-ol') {
                            <svg data-p-icon="list-ol" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('check-square') {
                            <svg data-p-icon="check-square" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('block-quote') {
                            <svg data-p-icon="block-quote" class="text-editor-menu-item-icon"></svg>
                        }
                        @case ('code') {
                            <svg data-p-icon="code" class="text-editor-menu-item-icon"></svg>
                        }
                    }
                    <span>{{ item.label }}</span>
                    @if (ctx.blockType() === item.type) {
                        <svg data-p-icon="check" class="text-editor-menu-item-check-icon"></svg>
                    }
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TurnIntoSubmenuUI {
    readonly ctx = inject(BLOCK_MENU_CONTEXT);
    readonly items = computed<Item[]>(() => {
        const c = this.ctx.commands();

        return [
            { icon: 'text', label: 'Text', type: 'text', action: () => c.turnInto.text() },
            { icon: 'heading-1', label: 'Heading 1', type: 'heading:1', action: () => c.turnInto.heading1() },
            { icon: 'heading-2', label: 'Heading 2', type: 'heading:2', action: () => c.turnInto.heading2() },
            { icon: 'heading-3', label: 'Heading 3', type: 'heading:3', action: () => c.turnInto.heading3() },
            { icon: 'list', label: 'Bullet List', type: 'bullet_list', action: () => c.turnInto.bulletList() },
            { icon: 'list-ol', label: 'Numbered List', type: 'ordered_list', action: () => c.turnInto.orderedList() },
            { icon: 'check-square', label: 'Check List', type: 'check_list', action: () => c.turnInto.checkList() },
            { icon: 'block-quote', label: 'Blockquote', type: 'blockquote', action: () => c.turnInto.blockquote() },
            { icon: 'code', label: 'Code Block', type: 'code_block', action: () => c.turnInto.codeBlock() }
        ];
    });
}
