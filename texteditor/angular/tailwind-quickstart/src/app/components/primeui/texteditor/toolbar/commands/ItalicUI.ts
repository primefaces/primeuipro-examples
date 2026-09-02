import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Italic } from '@primeicons/angular/italic';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'italic-ui',
    imports: [Italic],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().italic"
            [class.dark:bg-zinc-600]="ctx.state().italic"
            [attr.aria-pressed]="ctx.state().italic"
            aria-label="Italic"
            title="Italic"
            (click)="ctx.commands().italic()"
        >
            <svg data-p-icon="italic" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ItalicUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
