import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Code } from '@primeicons/angular/code';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'code-ui',
    imports: [Code],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().code"
            [class.dark:bg-zinc-600]="ctx.state().code"
            [attr.aria-pressed]="ctx.state().code"
            aria-label="Code"
            title="Code"
            (click)="ctx.commands().code()"
        >
            <svg data-p-icon="code" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class CodeUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
