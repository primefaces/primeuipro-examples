import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { AlignJustify } from '@primeicons/angular/align-justify';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-justify-ui',
    imports: [AlignJustify],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="active()"
            [class.dark:bg-zinc-600]="active()"
            [attr.aria-pressed]="active()"
            aria-label="Justify"
            title="Justify"
            (click)="ctx.commands().textAlign('justify')"
        >
            <svg data-p-icon="align-justify" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignJustifyUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly active = computed(() => this.ctx.state().textAlign === 'justify');
}
