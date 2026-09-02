import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Underline } from '@primeicons/angular/underline';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'underline-ui',
    imports: [Underline],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().underline" [attr.aria-pressed]="ctx.state().underline" aria-label="Underline" title="Underline" (click)="ctx.commands().underline()">
            <svg data-p-icon="underline" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class UnderlineUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
