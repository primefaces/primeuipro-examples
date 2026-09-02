import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Refresh } from '@primeicons/angular/refresh';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'redo-ui',
    imports: [Refresh],
    standalone: true,
    template: `
        <button type="button" class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Redo" title="Redo" (click)="ctx.commands().redo()">
            <svg data-p-icon="refresh" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class RedoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
