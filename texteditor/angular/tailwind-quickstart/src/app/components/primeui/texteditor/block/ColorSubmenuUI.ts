import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Check } from '@primeicons/angular/check';
import { BLOCK_MENU_CONTEXT } from '@primeui/angular-texteditor';

const textColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.8)' }
];

const bgColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.2)' }
];

@Component({
    selector: 'block-color-submenu-ui',
    imports: [Check],
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            <span class="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Text Color</span>
            @for (c of textColors; track c.label) {
                <button
                    type="button"
                    role="menuitem"
                    class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    (click)="ctx.commands().foregroundColor(c.value)"
                >
                    <span class="size-3.5 rounded-full border border-slate-300 dark:border-zinc-600 shrink-0" [style.background-color]="c.value || 'var(--p-text-editor-foreground)'"></span>
                    <span>{{ c.label }}</span>
                    @if ((ctx.state().foregroundColor || '') === c.value) {
                        <svg data-p-icon="check" class="size-3 ms-auto text-slate-500 dark:text-zinc-400"></svg>
                    }
                </button>
            }
            <span role="separator" class="block h-px bg-slate-200 dark:bg-zinc-700 my-1"></span>
            <span class="px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Background Color</span>
            @for (c of bgColors; track c.label) {
                <button
                    type="button"
                    role="menuitem"
                    class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    (click)="ctx.commands().backgroundColor(c.value)"
                >
                    <span class="size-3.5 rounded-full border border-slate-300 dark:border-zinc-600 shrink-0" [style.background-color]="c.value || 'var(--p-text-editor-background)'"></span>
                    <span>{{ c.label }}</span>
                    @if ((ctx.state().backgroundColor || '') === c.value) {
                        <svg data-p-icon="check" class="size-3 ms-auto text-slate-500 dark:text-zinc-400"></svg>
                    }
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ColorSubmenuUI {
    readonly ctx = inject(BLOCK_MENU_CONTEXT);
    readonly textColors = textColors;
    readonly bgColors = bgColors;
}
