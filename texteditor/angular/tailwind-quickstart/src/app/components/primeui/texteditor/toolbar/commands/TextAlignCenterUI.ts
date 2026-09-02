import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { AlignCenter } from '@primeicons/angular/align-center';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-center-ui',
    imports: [AlignCenter],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="active()"
            [class.dark:bg-zinc-600]="active()"
            [attr.aria-pressed]="active()"
            aria-label="Align center"
            title="Align Center"
            (click)="ctx.commands().textAlign('center')"
        >
            <svg data-p-icon="align-center" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignCenterUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly active = computed(() => this.ctx.state().textAlign === 'center');
}
