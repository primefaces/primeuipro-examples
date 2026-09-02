import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { SeparatorUI } from '../commands/SeparatorUI';
import { SubscriptUI } from '../commands/SubscriptUI';
import { SuperscriptUI } from '../commands/SuperscriptUI';
import { TextAlignCenterUI } from '../commands/TextAlignCenterUI';
import { TextAlignJustifyUI } from '../commands/TextAlignJustifyUI';
import { TextAlignLeftUI } from '../commands/TextAlignLeftUI';
import { TextAlignRightUI } from '../commands/TextAlignRightUI';

@Component({
    selector: 'context-toolbar-more-ui',
    imports: [SubscriptUI, SuperscriptUI, SeparatorUI, TextAlignLeftUI, TextAlignCenterUI, TextAlignRightUI, TextAlignJustifyUI],
    standalone: true,
    template: `
        <div class="text-editor-context-toolbar-content">
            <subscript-ui />
            <superscript-ui />
            <separator-ui />
            <text-align-left-ui />
            <text-align-center-ui />
            <text-align-right-ui />
            <text-align-justify-ui />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ContextToolbarMoreUI {}
