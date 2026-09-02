import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignJustify } from '@primeicons/angular/align-justify';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-justify-ui',
    imports: [AlignJustify],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().textAlign === 'justify'"
            [attr.aria-pressed]="ctx.state().textAlign === 'justify'"
            aria-label="Align justify"
            title="Align Justify"
            (click)="ctx.commands().textAlign('justify')"
        >
            <svg data-p-icon="align-justify" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignJustifyUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
