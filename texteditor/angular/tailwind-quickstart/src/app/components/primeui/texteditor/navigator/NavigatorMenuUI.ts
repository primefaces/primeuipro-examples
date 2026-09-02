import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { NAVIGATOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'navigator-menu-ui',
    standalone: true,
    template: `
        <div class="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg py-1 min-w-48 max-w-80 max-h-64 overflow-y-auto" role="menu">
            @for (heading of ctx.headings(); track heading.pos; let i = $index) {
                <button
                    type="button"
                    role="menuitem"
                    class="block w-full text-start px-2 py-1 text-xs border-0 rounded cursor-pointer truncate"
                    [class.text-blue-600]="i === ctx.activeIndex()"
                    [class.dark:text-blue-400]="i === ctx.activeIndex()"
                    [class.text-slate-700]="i !== ctx.activeIndex()"
                    [class.dark:text-zinc-300]="i !== ctx.activeIndex()"
                    [class.hover:bg-slate-100]="i !== ctx.activeIndex()"
                    [class.dark:hover:bg-zinc-700]="i !== ctx.activeIndex()"
                    [attr.data-active]="i === ctx.activeIndex()"
                    [style.padding-inline-start]="(heading.level - 1) * 0.75 + 0.5 + 'rem'"
                    (click)="ctx.scrollTo(heading.pos)"
                >
                    {{ heading.text || '(empty heading)' }}
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class NavigatorMenuUI {
    readonly ctx = inject(NAVIGATOR_CONTEXT);
}
