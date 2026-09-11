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
import { memo } from 'react';

export interface ContextToolbarUIProps {
    /** When true, also render `<TurnIntoUI>` for block-mode contexts. */
    block?: boolean;
    dismiss?: () => void;
}

export const ContextToolbarUI = memo(function ContextToolbarUI({ block, dismiss }: ContextToolbarUIProps) {
    return (
        <div className="text-editor-context-toolbar-content">
            <BoldUI />
            <ItalicUI />
            <UnderlineUI />
            <StrikethroughUI />
            <SeparatorUI />
            <ForegroundColorUI />
            <BackgroundColorUI />
            <SeparatorUI />
            <LinkUI />
            {block && (
                <>
                    <SeparatorUI />
                    <TurnIntoUI onDismiss={dismiss} />
                </>
            )}
            <SeparatorUI />
            <ToggleContextToolbarMoreUI />
        </div>
    );
});
