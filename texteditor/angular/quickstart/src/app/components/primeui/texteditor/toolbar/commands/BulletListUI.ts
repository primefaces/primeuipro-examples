import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { List } from '@primeicons/angular/list';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'bullet-list-ui',
    imports: [List],
    standalone: true,
    template: `
        <button
            type="button"
            class="text-editor-toolbar-item"
            [class.text-editor-toolbar-item-active]="ctx.state().bulletList"
            [attr.aria-pressed]="ctx.state().bulletList"
            aria-label="Bullet list"
            title="Bullet List"
            (click)="ctx.commands().bulletList()"
        >
            <svg data-p-icon="list" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BulletListUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
