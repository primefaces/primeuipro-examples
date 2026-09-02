import { ChangeDetectionStrategy, Component, computed, input, viewChild, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { CheckSquare } from '@primeicons/angular/check-square';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { List } from '@primeicons/angular/list';
import { ListOl } from '@primeicons/angular/list-ol';
import { Sync } from '@primeicons/angular/sync';
import { Text } from '@primeicons/angular/text';
import { Popover } from 'primeng/popover';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

interface TurnIntoOption {
    key: string;
    label: string;
    icon: string;
    action: () => void;
}

@Component({
    selector: 'turn-into-ui',
    imports: [BlockQuote, CheckSquare, Code, Heading1, Heading2, Heading3, List, ListOl, Sync, Text, Popover],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Turn into" title="Turn Into" aria-haspopup="menu" (click)="op.toggle($event)">
            <svg data-p-icon="sync" class="text-editor-toolbar-item-icon"></svg>
        </button>
        <p-popover #op>
            <div class="text-editor-turn-into-grid">
                @for (opt of options(); track opt.key) {
                    <button type="button" class="text-editor-turn-into-grid-btn" [class.text-editor-turn-into-grid-btn-active]="activeType() === opt.key" [title]="opt.label" (click)="apply(opt.action)">
                        @switch (opt.icon) {
                            @case ('text') {
                                <svg data-p-icon="text" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('heading-1') {
                                <svg data-p-icon="heading-1" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('heading-2') {
                                <svg data-p-icon="heading-2" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('heading-3') {
                                <svg data-p-icon="heading-3" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('list') {
                                <svg data-p-icon="list" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('list-ol') {
                                <svg data-p-icon="list-ol" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('check-square') {
                                <svg data-p-icon="check-square" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('block-quote') {
                                <svg data-p-icon="block-quote" class="text-editor-turn-into-grid-icon"></svg>
                            }
                            @case ('code') {
                                <svg data-p-icon="code" class="text-editor-turn-into-grid-icon"></svg>
                            }
                        }
                    </button>
                }
            </div>
        </p-popover>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TurnIntoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly onDismiss = input<(() => void) | undefined>();
    readonly op = viewChild.required<Popover>('op');

    readonly activeType = computed(() => {
        const s = this.ctx.state();

        if (s.heading === 1) return 'heading1';

        if (s.heading === 2) return 'heading2';

        if (s.heading === 3) return 'heading3';

        if (s.bulletList) return 'bulletList';

        if (s.orderedList) return 'orderedList';

        if (s.checkList) return 'checkList';

        if (s.blockquote) return 'blockquote';

        return 'text';
    });

    readonly options = computed<TurnIntoOption[]>(() => {
        const c = this.ctx.commands();

        return [
            { key: 'text', label: 'Text', icon: 'text', action: () => c.turnInto.text() },
            { key: 'heading1', label: 'Heading 1', icon: 'heading-1', action: () => c.turnInto.heading1() },
            { key: 'heading2', label: 'Heading 2', icon: 'heading-2', action: () => c.turnInto.heading2() },
            { key: 'heading3', label: 'Heading 3', icon: 'heading-3', action: () => c.turnInto.heading3() },
            { key: 'bulletList', label: 'Bullet List', icon: 'list', action: () => c.turnInto.bulletList() },
            { key: 'orderedList', label: 'Numbered List', icon: 'list-ol', action: () => c.turnInto.orderedList() },
            { key: 'checkList', label: 'Checklist', icon: 'check-square', action: () => c.turnInto.checkList() },
            { key: 'blockquote', label: 'Blockquote', icon: 'block-quote', action: () => c.turnInto.blockquote() },
            { key: 'codeBlock', label: 'Code Block', icon: 'code', action: () => c.turnInto.codeBlock() }
        ];
    });

    apply(fn: () => void) {
        fn();
        this.op().hide();
        this.onDismiss()?.();
    }
}
