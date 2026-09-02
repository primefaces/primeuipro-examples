import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Subscript } from '@primeicons/angular/subscript';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'subscript-ui',
    imports: [Subscript],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [class.text-editor-toolbar-item-active]="ctx.state().subscript" [attr.aria-pressed]="ctx.state().subscript" aria-label="Subscript" title="Subscript" (click)="ctx.commands().subscript()">
            <svg data-p-icon="subscript" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SubscriptUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
