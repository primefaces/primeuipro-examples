import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Subscript } from '@primeicons/angular/subscript';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'subscript-ui',
    imports: [Subscript],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().subscript"
            [class.dark:bg-zinc-600]="ctx.state().subscript"
            [attr.aria-pressed]="ctx.state().subscript"
            aria-label="Subscript"
            title="Subscript"
            (click)="ctx.commands().subscript()"
        >
            <svg data-p-icon="subscript" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SubscriptUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
