import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { BackgroundColorUI } from '../commands/BackgroundColorUI';
import { BoldUI } from '../commands/BoldUI';
import { ForegroundColorUI } from '../commands/ForegroundColorUI';
import { ItalicUI } from '../commands/ItalicUI';
import { LinkUI } from '../commands/LinkUI';
import { SeparatorUI } from '../commands/SeparatorUI';
import { StrikethroughUI } from '../commands/StrikethroughUI';
import { ToggleContextToolbarMoreUI } from '../commands/ToggleContextToolbarMoreUI';
import { TurnIntoUI } from '../commands/TurnIntoUI';
import { UnderlineUI } from '../commands/UnderlineUI';

@Component({
    selector: 'context-toolbar-ui',
    imports: [BackgroundColorUI, BoldUI, ForegroundColorUI, ItalicUI, LinkUI, SeparatorUI, StrikethroughUI, ToggleContextToolbarMoreUI, TurnIntoUI, UnderlineUI],
    standalone: true,
    template: `
        <div class="flex items-center gap-0.5 px-1 py-0.5">
            <bold-ui />
            <italic-ui />
            <underline-ui />
            <strikethrough-ui />
            <separator-ui />
            <foreground-color-ui />
            <background-color-ui />
            <separator-ui />
            <link-ui />
            @if (block()) {
                <separator-ui />
                <turn-into-ui />
            }
            <separator-ui />
            <toggle-context-toolbar-more-ui />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ContextToolbarUI {
    readonly block = input<boolean>(false);
}
