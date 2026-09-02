import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Print } from '@primeicons/angular/print';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'print-ui',
    imports: [Print],
    standalone: true,
    template: `
        <button type="button" class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Print" title="Print" (click)="ctx.commands().print()">
            <svg data-p-icon="print" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class PrintUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
