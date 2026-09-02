import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { CheckSquare } from '@primeicons/angular/check-square';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'check-list-ui',
    imports: [CheckSquare],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().checkList"
            [class.dark:bg-zinc-600]="ctx.state().checkList"
            [attr.aria-pressed]="ctx.state().checkList"
            aria-label="Check list"
            title="Check List"
            (click)="ctx.commands().checkList()"
        >
            <svg data-p-icon="check-square" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class CheckListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
