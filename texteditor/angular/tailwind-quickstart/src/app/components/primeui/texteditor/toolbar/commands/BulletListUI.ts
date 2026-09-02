import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { List } from '@primeicons/angular/list';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'bullet-list-ui',
    imports: [List],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="ctx.state().bulletList"
            [class.dark:bg-zinc-600]="ctx.state().bulletList"
            [attr.aria-pressed]="ctx.state().bulletList"
            aria-label="Bullet list"
            title="Bullet List"
            (click)="ctx.commands().bulletList()"
        >
            <svg data-p-icon="list" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BulletListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
