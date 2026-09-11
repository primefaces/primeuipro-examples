import { cn } from '@primeuix/utils';
import { useNavigatorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

const widthByLevel: Record<number, string> = {
    1: 'w-4',
    2: 'w-3.5',
    3: 'w-3',
    4: 'w-2.5',
    5: 'w-2',
    6: 'w-1.5'
};

export const NavigatorTriggerUI = memo(function NavigatorTriggerUI() {
    const { headings, activeIndex } = useNavigatorContext();

    return (
        <>
            {headings.map((heading, index) => (
                <div
                    key={heading.pos}
                    aria-hidden="true"
                    data-level={heading.level}
                    data-active={index === activeIndex}
                    className={cn(
                        'h-0.5 rounded-sm transition-all duration-150',
                        widthByLevel[heading.level] ?? 'w-3',
                        index === activeIndex ? 'bg-slate-900 dark:bg-zinc-100 opacity-100' : 'bg-slate-400 dark:bg-zinc-500 opacity-40 hover:opacity-80'
                    )}
                />
            ))}
        </>
    );
});
