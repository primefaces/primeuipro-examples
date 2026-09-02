import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-left-ui',
    imports: [AlignLeft],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            [class.bg-slate-200]="active()"
            [class.dark:bg-zinc-600]="active()"
            [attr.aria-pressed]="active()"
            aria-label="Align left"
            title="Align Left"
            (click)="ctx.commands().textAlign('left')"
        >
            <svg data-p-icon="align-left" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignLeftUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly active = computed(() => this.ctx.state().textAlign === 'left');
}
