import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-left-ui',
    imports: [AlignLeft],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().textAlign === 'left'"
            [attr.aria-pressed]="ctx.state().textAlign === 'left'"
            aria-label="Align left"
            title="Align Left"
            (click)="ctx.commands().textAlign('left')"
        >
            <svg data-p-icon="align-left" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignLeftUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
