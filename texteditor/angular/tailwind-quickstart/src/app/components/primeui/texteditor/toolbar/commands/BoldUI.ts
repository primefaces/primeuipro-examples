import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Bold } from '@primeicons/angular/bold';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'bold-ui',
    imports: [Bold],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().bold"
            [class.dark:bg-zinc-600]="ctx.state().bold"
            [attr.aria-pressed]="ctx.state().bold"
            aria-label="Bold"
            title="Bold"
            (click)="ctx.commands().bold()"
        >
            <svg data-p-icon="bold" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BoldUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
