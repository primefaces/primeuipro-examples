import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Superscript } from '@primeicons/angular/superscript';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'superscript-ui',
    imports: [Superscript],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().superscript"
            [attr.aria-pressed]="ctx.state().superscript"
            aria-label="Superscript"
            title="Superscript"
            (click)="ctx.commands().superscript()"
        >
            <svg data-p-icon="superscript" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SuperscriptUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
