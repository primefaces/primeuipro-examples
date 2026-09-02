import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Underline } from '@primeicons/angular/underline';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'underline-ui',
    imports: [Underline],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().underline"
            [class.dark:bg-zinc-600]="ctx.state().underline"
            [attr.aria-pressed]="ctx.state().underline"
            aria-label="Underline"
            title="Underline"
            (click)="ctx.commands().underline()"
        >
            <svg data-p-icon="underline" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class UnderlineUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
