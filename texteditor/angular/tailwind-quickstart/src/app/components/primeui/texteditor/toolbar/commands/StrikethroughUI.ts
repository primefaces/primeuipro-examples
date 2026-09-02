import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Strikethrough } from '@primeicons/angular/strikethrough';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'strikethrough-ui',
    imports: [Strikethrough],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().strikethrough"
            [class.dark:bg-zinc-600]="ctx.state().strikethrough"
            [attr.aria-pressed]="ctx.state().strikethrough"
            aria-label="Strikethrough"
            title="Strikethrough"
            (click)="ctx.commands().strikethrough()"
        >
            <svg data-p-icon="strikethrough" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class StrikethroughUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
