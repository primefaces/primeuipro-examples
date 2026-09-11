import { cn } from '@primeuix/utils';
import { useNavigatorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const NavigatorMenuUI = memo(function NavigatorMenuUI() {
    const { headings, activeIndex, scrollTo } = useNavigatorContext();

    return (
        <div className="text-editor-navigator-popover-content" role="menu">
            {headings.map((heading, index) => (
                <button
                    key={heading.pos}
                    type="button"
                    role="menuitem"
                    className={cn('text-editor-navigator-popover-item', {
                        'text-editor-navigator-popover-item-active': index === activeIndex
                    })}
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
