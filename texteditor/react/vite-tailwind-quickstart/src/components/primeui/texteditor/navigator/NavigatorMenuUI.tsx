import { useNavigatorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const NavigatorMenuUI = memo(function NavigatorMenuUI() {
    const { scrollTo, activeIndex, headings } = useNavigatorContext();

    return (
        <div className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg py-1 min-w-48 max-w-80 max-h-64 overflow-y-auto" role="menu">
            {headings.map((heading, index) => (
                <button
                    key={heading.pos}
                    type="button"
                    role="menuitem"
                    className={cn(
                        'block w-full text-start px-2 py-1 text-xs border-0 rounded cursor-pointer truncate',
                        index === activeIndex ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-700'
                    )}
                    data-active={index === activeIndex}
                    aria-current={index === activeIndex ? 'true' : undefined}
                    style={{ paddingInlineStart: `${(heading.level - 1) * 0.75 + 0.5}rem` }}
                    onClick={() => scrollTo(heading.pos)}
                >
                    {heading.text || '(empty heading)'}
                </button>
            ))}
        </div>
    );
});
