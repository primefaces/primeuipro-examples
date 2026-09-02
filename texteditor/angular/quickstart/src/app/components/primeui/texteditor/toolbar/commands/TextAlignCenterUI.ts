import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { AlignCenter } from '@primeicons/angular/align-center';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'text-align-center-ui',
    imports: [AlignCenter],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().textAlign === 'center'"
            [attr.aria-pressed]="ctx.state().textAlign === 'center'"
            aria-label="Align center"
            title="Align Center"
            (click)="ctx.commands().textAlign('center')"
        >
            <svg data-p-icon="align-center" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignCenterUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
