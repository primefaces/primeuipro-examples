import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewChild, ViewEncapsulation, afterNextRender, inject } from '@angular/core';
import { EllipsisV } from '@primeicons/angular/ellipsis-v';
import { CONTEXT_TOOLBAR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'toggle-context-toolbar-more-ui',
    imports: [EllipsisV],
    standalone: true,
    template: `
        <button
            #btn
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.moreActive()"
            [attr.aria-pressed]="ctx.moreActive()"
            aria-haspopup="menu"
            [attr.aria-expanded]="ctx.moreActive()"
            aria-label="More options"
            title="More"
            (click)="onClick($event)"
        >
            <svg data-p-icon="ellipsis-v" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ToggleContextToolbarMoreUI {
    @ViewChild('btn', { static: true }) btn!: ElementRef<HTMLButtonElement>;

    readonly ctx = inject(CONTEXT_TOOLBAR_CONTEXT);
    private readonly destroyRef = inject(DestroyRef);

    constructor() {
        afterNextRender(() => this.ctx.setMoreTrigger(this.btn.nativeElement));
        this.destroyRef.onDestroy(() => this.ctx.setMoreTrigger(null));
    }

    onClick(event: MouseEvent) {
        this.ctx.toggleMore(event);
    }
}
