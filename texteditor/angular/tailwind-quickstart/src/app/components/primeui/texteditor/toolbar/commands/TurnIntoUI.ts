import { ChangeDetectionStrategy, Component, computed, ElementRef, output, ViewChild, ViewEncapsulation, inject } from '@angular/core';
import { BlockQuote } from '@primeicons/angular/block-quote';
import { CheckSquare } from '@primeicons/angular/check-square';
import { Code } from '@primeicons/angular/code';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { List } from '@primeicons/angular/list';
import { ListOl } from '@primeicons/angular/list-ol';
import { Pencil } from '@primeicons/angular/pencil';
import { Sync } from '@primeicons/angular/sync';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

interface Option {
    key: string;
    label: string;
    icon: string;
    action: () => void;
}

let uid = 0;

@Component({
    selector: 'turn-into-ui',
    imports: [BlockQuote, CheckSquare, Code, Heading1, Heading2, Heading3, List, ListOl, Pencil, Sync],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            title="Turn Into"
            aria-label="Turn into"
            [attr.popovertarget]="popoverId"
            [style.anchor-name]="anchorName"
        >
            <svg data-p-icon="sync" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>

        <div
            #popover
            [id]="popoverId"
            [attr.popover]="'auto'"
            [style.position-anchor]="anchorName"
            style="top: anchor(bottom); left: anchor(left); position-area: block-end span-inline-end; margin-top: 0.25rem"
            class="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-1 m-0"
        >
            <div class="grid grid-cols-3 gap-1 p-0.5">
                @for (opt of options(); track opt.key) {
                    <button
                        type="button"
                        class="inline-flex items-center justify-center size-8 rounded border-0 cursor-pointer transition-colors"
                        [class.bg-slate-200]="activeType() === opt.key"
                        [class.dark:bg-zinc-600]="activeType() === opt.key"
                        [class.text-slate-900]="activeType() === opt.key"
                        [class.dark:text-zinc-100]="activeType() === opt.key"
                        [class.text-slate-500]="activeType() !== opt.key"
                        [class.dark:text-zinc-400]="activeType() !== opt.key"
                        [class.hover:bg-slate-100]="activeType() !== opt.key"
                        [class.dark:hover:bg-zinc-700]="activeType() !== opt.key"
                        [class.hover:text-slate-700]="activeType() !== opt.key"
                        [class.dark:hover:text-zinc-200]="activeType() !== opt.key"
                        [title]="opt.label"
                        (click)="apply(opt.action)"
                    >
                        @switch (opt.icon) {
                            @case ('pencil') {
                                <svg data-p-icon="pencil" class="size-4"></svg>
                            }
                            @case ('heading-1') {
                                <svg data-p-icon="heading-1" class="size-4"></svg>
                            }
                            @case ('heading-2') {
                                <svg data-p-icon="heading-2" class="size-4"></svg>
                            }
                            @case ('heading-3') {
                                <svg data-p-icon="heading-3" class="size-4"></svg>
                            }
                            @case ('list') {
                                <svg data-p-icon="list" class="size-4"></svg>
                            }
                            @case ('list-ol') {
                                <svg data-p-icon="list-ol" class="size-4"></svg>
                            }
                            @case ('check-square') {
                                <svg data-p-icon="check-square" class="size-4"></svg>
                            }
                            @case ('block-quote') {
                                <svg data-p-icon="block-quote" class="size-4"></svg>
                            }
                            @case ('code') {
                                <svg data-p-icon="code" class="size-4"></svg>
                            }
                        }
                    </button>
                }
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TurnIntoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly dismissed = output<void>();
    private readonly _id = ++uid;
    readonly popoverId = `te-tw-turn-into-popover-${this._id}`;
    readonly anchorName = `--te-tw-turn-into-anchor-${this._id}`;

    @ViewChild('popover') popoverRef?: ElementRef<HTMLDivElement>;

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

    readonly options = computed<Option[]>(() => {
        const c = this.ctx.commands();

        return [
            { key: 'text', label: 'Text', icon: 'pencil', action: () => c.turnInto.text() },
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

    apply(fn: () => void): void {
        fn();
        this.popoverRef?.nativeElement.hidePopover?.();
        this.dismissed.emit();
    }
}
