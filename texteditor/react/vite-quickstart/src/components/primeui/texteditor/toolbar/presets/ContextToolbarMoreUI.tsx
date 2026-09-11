import { SeparatorUI } from '../commands/SeparatorUI';
import { SubscriptUI } from '../commands/SubscriptUI';
import { SuperscriptUI } from '../commands/SuperscriptUI';
import { TextAlignCenterUI } from '../commands/TextAlignCenterUI';
import { TextAlignJustifyUI } from '../commands/TextAlignJustifyUI';
import { TextAlignLeftUI } from '../commands/TextAlignLeftUI';
import { TextAlignRightUI } from '../commands/TextAlignRightUI';
import { memo } from 'react';

export const ContextToolbarMoreUI = memo(function ContextToolbarMoreUI() {
    return (
        <div className="text-editor-context-toolbar-content">
            <SubscriptUI />
            <SuperscriptUI />
            <SeparatorUI />
            <TextAlignLeftUI />
            <TextAlignCenterUI />
            <TextAlignRightUI />
            <TextAlignJustifyUI />
        </div>
    );
});
