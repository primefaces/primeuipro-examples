import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { CheckSquare } from '@primeicons/angular/check-square';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'check-list-ui',
    imports: [CheckSquare],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().checkList"
            [attr.aria-pressed]="ctx.state().checkList"
            aria-label="Check list"
            title="Check List"
            (click)="ctx.commands().checkList()"
        >
            <svg data-p-icon="check-square" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class CheckListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
