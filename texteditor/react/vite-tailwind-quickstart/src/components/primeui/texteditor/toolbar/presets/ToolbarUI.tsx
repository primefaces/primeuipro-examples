import { memo } from 'react';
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

export const ToolbarUI = memo(function ToolbarUI() {
    return (
        <div className="flex items-center flex-wrap gap-1.5 px-2 py-1.5">
            <HeadingUI />
            <SeparatorUI />
            <BoldUI />
            <ItalicUI />
            <UnderlineUI />
            <StrikethroughUI />
            <SeparatorUI />
            <BlockquoteUI />
            <BulletListUI />
            <OrderedListUI />
            <CheckListUI />
            <SeparatorUI />
            <UndoUI />
            <RedoUI />
        </div>
    );
});
