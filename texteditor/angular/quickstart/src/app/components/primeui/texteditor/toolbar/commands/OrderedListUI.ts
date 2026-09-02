import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { ListOl } from '@primeicons/angular/list-ol';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'ordered-list-ui',
    imports: [ListOl],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().orderedList"
            [attr.aria-pressed]="ctx.state().orderedList"
            aria-label="Ordered list"
            title="Ordered List"
            (click)="ctx.commands().orderedList()"
        >
            <svg data-p-icon="list-ol" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class OrderedListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
