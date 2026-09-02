import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Code } from '@primeicons/angular/code';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'code-ui',
    imports: [Code],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().code" [attr.aria-pressed]="ctx.state().code" aria-label="Code" title="Code" (click)="ctx.commands().code()">
            <svg data-p-icon="code" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class CodeUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
