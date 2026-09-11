import { EllipsisV as EllipsisVIcon } from '@primeicons/react/ellipsis-v';
import { cn } from '@primeuix/utils';
import { useContextToolbarContext } from '@primeui/react-texteditor';
import { memo, useEffect, useRef } from 'react';

export const ToggleContextToolbarMoreUI = memo(function ToggleContextToolbarMoreUI() {
    const { moreActive, toggleMore, setMoreTrigger } = useContextToolbarContext();
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        setMoreTrigger(buttonRef.current);

        return () => setMoreTrigger(null);
    }, [setMoreTrigger]);

    return (
        <button
            ref={buttonRef}
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': moreActive })}
            aria-pressed={moreActive}
            aria-haspopup="menu"
            aria-expanded={moreActive}
            aria-label="More options"
            title="More"
            onClick={toggleMore}
        >
            <EllipsisVIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
