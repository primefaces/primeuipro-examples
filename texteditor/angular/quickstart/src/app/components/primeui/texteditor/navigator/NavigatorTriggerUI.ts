import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { NAVIGATOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'navigator-trigger-ui',
    standalone: true,
    template: `
        @for (heading of ctx.headings(); track heading.pos; let i = $index) {
            <div aria-hidden="true" class="p-text-editor-navigator-bar" [attr.data-level]="heading.level" [attr.data-active]="i === ctx.activeIndex()"></div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { style: 'display: flex; flex-direction: column; align-items: end; gap: 8px; align-self: stretch' }
})
export class NavigatorTriggerUI {
    readonly ctx = inject(NAVIGATOR_CONTEXT);
}
