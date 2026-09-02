import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Bold } from '@primeicons/angular/bold';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'bold-ui',
    imports: [Bold],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().bold" [attr.aria-pressed]="ctx.state().bold" aria-label="Bold" title="Bold" (click)="ctx.commands().bold()">
            <svg data-p-icon="bold" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BoldUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
