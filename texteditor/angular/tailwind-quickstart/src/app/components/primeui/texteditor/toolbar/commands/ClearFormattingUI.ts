import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Eraser } from '@primeicons/angular/eraser';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'clear-formatting-ui',
    imports: [Eraser],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            [disabled]="!ctx.state().hasSelection"
            aria-label="Clear formatting"
            title="Clear Formatting"
            (click)="ctx.commands().clearFormatting()"
        >
            <svg data-p-icon="eraser" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ClearFormattingUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
