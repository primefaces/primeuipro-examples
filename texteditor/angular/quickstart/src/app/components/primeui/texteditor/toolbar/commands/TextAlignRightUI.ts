import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignRight } from '@primeicons/angular/align-right';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-right-ui',
    imports: [AlignRight],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().textAlign === 'right'"
            [attr.aria-pressed]="ctx.state().textAlign === 'right'"
            aria-label="Align right"
            title="Align Right"
            (click)="ctx.commands().textAlign('right')"
        >
            <svg data-p-icon="align-right" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignRightUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
