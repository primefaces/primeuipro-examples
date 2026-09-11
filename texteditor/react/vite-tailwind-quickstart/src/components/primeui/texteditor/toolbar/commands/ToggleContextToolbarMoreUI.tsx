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
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': moreActive })}
            aria-pressed={moreActive}
            aria-haspopup="menu"
            aria-expanded={moreActive}
            aria-label="More options"
            title="More"
            onClick={toggleMore}
        >
            <EllipsisVIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
