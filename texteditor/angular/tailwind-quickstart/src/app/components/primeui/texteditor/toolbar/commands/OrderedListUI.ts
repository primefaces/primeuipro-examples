import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { ListOl } from '@primeicons/angular/list-ol';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'ordered-list-ui',
    imports: [ListOl],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().orderedList"
            [class.dark:bg-zinc-600]="ctx.state().orderedList"
            [attr.aria-pressed]="ctx.state().orderedList"
            aria-label="Ordered list"
            title="Ordered List"
            (click)="ctx.commands().orderedList()"
        >
            <svg data-p-icon="list-ol" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class OrderedListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
