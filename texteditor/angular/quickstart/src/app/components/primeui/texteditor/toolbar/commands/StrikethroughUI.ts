import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Strikethrough } from '@primeicons/angular/strikethrough';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'strikethrough-ui',
    imports: [Strikethrough],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().strikethrough"
            [attr.aria-pressed]="ctx.state().strikethrough"
            aria-label="Strikethrough"
            title="Strikethrough"
            (click)="ctx.commands().strikethrough()"
        >
            <svg data-p-icon="strikethrough" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class StrikethroughUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
