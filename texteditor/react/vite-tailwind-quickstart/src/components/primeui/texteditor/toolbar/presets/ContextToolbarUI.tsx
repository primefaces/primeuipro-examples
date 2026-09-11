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
}

export const ContextToolbarUI = memo(function ContextToolbarUI({ block }: ContextToolbarUIProps) {
    return (
        <div className="flex items-center gap-0.5 px-1 py-0.5">
            <BoldUI />
            <ItalicUI />
            <UnderlineUI />
            <StrikethroughUI />
            <SeparatorUI />
            <ForegroundColorUI />
            <BackgroundColorUI />
            <SeparatorUI />
            <LinkUI />
            {block ? (
                <>
                    <SeparatorUI />
                    <TurnIntoUI />
                </>
            ) : null}
            <SeparatorUI />
            <ToggleContextToolbarMoreUI />
        </div>
    );
});
