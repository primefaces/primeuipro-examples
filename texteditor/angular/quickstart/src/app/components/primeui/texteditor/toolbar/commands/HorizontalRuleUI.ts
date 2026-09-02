import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Minus } from '@primeicons/angular/minus';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'horizontal-rule-ui',
    imports: [Minus],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Horizontal rule" title="Horizontal Rule" (click)="ctx.commands().insertHorizontalRule()">
            <svg data-p-icon="minus" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HorizontalRuleUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
