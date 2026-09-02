import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { EllipsisV } from '@primeicons/angular/ellipsis-v';
import { Plus } from '@primeicons/angular/plus';
import { BLOCK_CONTROLS_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'block-controls-ui',
    imports: [EllipsisV, Plus],
    standalone: true,
    template: `
        <div class="text-editor-block-controls-content">
            <button type="button" class="text-editor-block-add" aria-label="Add block below" title="Add block below" (click)="ctx.addBlock(ctx.index())">
                <svg data-p-icon="plus"></svg>
            </button>
            <button
                type="button"
                class="text-editor-block-drag-handle"
                aria-label="Block options"
                draggable="true"
                title="Drag to reorder"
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
