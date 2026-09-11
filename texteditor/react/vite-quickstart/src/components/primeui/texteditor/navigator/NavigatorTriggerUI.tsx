import { useNavigatorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const NavigatorTriggerUI = memo(function NavigatorTriggerUI() {
    const { headings, activeIndex } = useNavigatorContext();

    return (
        <>
            {headings.map((heading, index) => (
                <div key={heading.pos} aria-hidden="true" className="p-text-editor-navigator-bar" data-level={heading.level} data-active={index === activeIndex} />
            ))}
        </>
    );
});
