import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'separator-ui',
    standalone: true,
    template: ` <span class="text-editor-toolbar-separator" role="separator" aria-orientation="vertical"></span> `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SeparatorUI {}
