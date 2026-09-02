import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Superscript } from '@primeicons/angular/superscript';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'superscript-ui',
    imports: [Superscript],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().superscript"
            [class.dark:bg-zinc-600]="ctx.state().superscript"
            [attr.aria-pressed]="ctx.state().superscript"
            aria-label="Superscript"
            title="Superscript"
            (click)="ctx.commands().superscript()"
        >
            <svg data-p-icon="superscript" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SuperscriptUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
