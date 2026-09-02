import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { EllipsisV } from '@primeicons/angular/ellipsis-v';
import { Plus } from '@primeicons/angular/plus';
import { BLOCK_CONTROLS_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'block-controls-ui',
    imports: [EllipsisV, Plus],
    standalone: true,
    template: `
        <div class="flex items-center gap-0.5 mt-1">
            <button
                type="button"
                class="inline-flex items-center justify-center size-5 border border-transparent rounded-full cursor-pointer text-slate-500 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-600 text-sm p-0"
                title="Add block below"
                aria-label="Add block below"
                (click)="ctx.addBlock(ctx.index())"
            >
                <svg data-p-icon="plus"></svg>
            </button>
            <button
                type="button"
                class="inline-flex items-center justify-center size-5 border border-transparent rounded-full cursor-grab active:cursor-grabbing tracking-[-2px] text-slate-500 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-600 text-sm p-0"
                draggable="true"
                title="Drag to reorder"
                aria-label="Block options"
                (dragstart)="ctx.onDragStart(ctx.index(), $event)"
                (dragend)="ctx.onDragEnd()"
                (click)="ctx.onDragHandleClick(ctx.index(), $event)"
            >
                <svg data-p-icon="ellipsis-v"></svg>
            </button>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BlockControlsUI {
    readonly ctx = inject(BLOCK_CONTROLS_CONTEXT);
}
