import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { NAVIGATOR_CONTEXT } from '@primeui/angular-texteditor';

const WIDTH_BY_LEVEL: Record<number, string> = {
    1: 'w-4',
    2: 'w-3.5',
    3: 'w-3',
    4: 'w-2.5',
    5: 'w-2',
    6: 'w-1.5'
};

@Component({
    selector: 'navigator-trigger-ui',
    standalone: true,
    template: `
        @for (heading of ctx.headings(); track heading.pos; let i = $index) {
            <div
                aria-hidden="true"
                class="h-0.5 rounded-sm transition-all duration-150"
                [class]="widthClass(heading.level)"
                [class.bg-slate-900]="i === ctx.activeIndex()"
                [class.dark:bg-zinc-100]="i === ctx.activeIndex()"
                [class.opacity-100]="i === ctx.activeIndex()"
                [class.bg-slate-400]="i !== ctx.activeIndex()"
                [class.dark:bg-zinc-500]="i !== ctx.activeIndex()"
                [class.opacity-40]="i !== ctx.activeIndex()"
                [class.hover:opacity-80]="i !== ctx.activeIndex()"
                [attr.data-level]="heading.level"
                [attr.data-active]="i === ctx.activeIndex()"
            ></div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { style: 'display: flex; flex-direction: column; align-items: end; gap: 8px; align-self: stretch' }
})
export class NavigatorTriggerUI {
    readonly ctx = inject(NAVIGATOR_CONTEXT);
    widthClass(level: number) {
        return WIDTH_BY_LEVEL[level] ?? 'w-3';
    }
}
