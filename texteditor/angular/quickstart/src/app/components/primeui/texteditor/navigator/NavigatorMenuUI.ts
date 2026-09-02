import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { NAVIGATOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'navigator-menu-ui',
    standalone: true,
    template: `
        <div class="text-editor-navigator-popover-content" role="menu">
            @for (heading of ctx.headings(); track heading.pos; let i = $index) {
                <button
                    type="button"
                    role="menuitem"
                    class="text-editor-navigator-popover-item"
                    [class.text-editor-navigator-popover-item-active]="i === ctx.activeIndex()"
                    [attr.data-active]="i === ctx.activeIndex()"
                    [style.paddingInlineStart]="(heading.level - 1) * 0.75 + 0.5 + 'rem'"
                    (click)="ctx.scrollTo(heading.pos)"
                >
                    {{ heading.text || '(empty heading)' }}
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class NavigatorMenuUI {
    readonly ctx = inject(NAVIGATOR_CONTEXT);
}
