import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Replay } from '@primeicons/angular/replay';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'undo-ui',
    imports: [Replay],
    standalone: true,
    template: `
        <button type="button" class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Undo" title="Undo" (click)="ctx.commands().undo()">
            <svg data-p-icon="replay" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class UndoUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
