import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { BlockquoteUI } from '../commands/BlockquoteUI';
import { BoldUI } from '../commands/BoldUI';
import { BulletListUI } from '../commands/BulletListUI';
import { CheckListUI } from '../commands/CheckListUI';
import { HeadingUI } from '../commands/HeadingUI';
import { ItalicUI } from '../commands/ItalicUI';
import { OrderedListUI } from '../commands/OrderedListUI';
import { RedoUI } from '../commands/RedoUI';
import { SeparatorUI } from '../commands/SeparatorUI';
import { StrikethroughUI } from '../commands/StrikethroughUI';
import { UnderlineUI } from '../commands/UnderlineUI';
import { UndoUI } from '../commands/UndoUI';

@Component({
    selector: 'toolbar-ui',
    imports: [BlockquoteUI, BoldUI, BulletListUI, CheckListUI, HeadingUI, ItalicUI, OrderedListUI, RedoUI, SeparatorUI, StrikethroughUI, UnderlineUI, UndoUI],
    standalone: true,
    template: `
        <div class="flex items-center flex-wrap gap-1.5 px-2 py-1.5">
            <heading-ui />
            <separator-ui />
            <bold-ui />
            <italic-ui />
            <underline-ui />
            <strikethrough-ui />
            <separator-ui />
            <blockquote-ui />
            <bullet-list-ui />
            <ordered-list-ui />
            <check-list-ui />
            <separator-ui />
            <undo-ui />
            <redo-ui />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ToolbarUI {}
