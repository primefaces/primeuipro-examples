import { Highlighter as HighlightIcon } from '@primeicons/react/highlighter';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo, useId, useRef } from 'react';

const colors = [
    { label: 'Default', value: '', displayColor: '' },
    { label: 'Light Gray', value: 'rgba(140, 140, 140, 0.2)', displayColor: 'rgb(140, 140, 140)' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)', displayColor: 'rgb(235, 87, 87)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)', displayColor: 'rgb(242, 153, 74)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)', displayColor: 'rgb(242, 201, 76)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)', displayColor: 'rgb(39, 174, 96)' },
    { label: 'Teal', value: 'rgba(56, 178, 172, 0.25)', displayColor: 'rgb(56, 178, 172)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)', displayColor: 'rgb(47, 128, 237)' },
    { label: 'Indigo', value: 'rgba(86, 103, 210, 0.25)', displayColor: 'rgb(86, 103, 210)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)', displayColor: 'rgb(155, 81, 224)' },
    { label: 'Pink', value: 'rgba(213, 63, 140, 0.25)', displayColor: 'rgb(213, 63, 140)' },
    { label: 'Cyan', value: 'rgba(0, 181, 216, 0.25)', displayColor: 'rgb(0, 181, 216)' }
];

export const BackgroundColorUI = memo(function BackgroundColorUI() {
    const { commands, state } = useTextEditorContext();
    const popoverRef = useRef<HTMLDivElement | null>(null);
    const id = useId();
    const popoverId = `bg-color-popover-${id}`;
    const anchorName = `--bg-color-anchor-${id.replace(/[^\w]/g, '')}`;

    const activeColor = colors.find((c) => c.value === state.backgroundColor)?.displayColor || 'currentColor';

    const apply = (color: string) => {
        commands.backgroundColor(color);
        popoverRef.current?.hidePopover?.();
    };

    return (
        <>
            <button
                type="button"
                className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
                title="Background Color"
                aria-haspopup="dialog"
                aria-label="Background color"
                popoverTarget={popoverId}
                style={{ anchorName } as React.CSSProperties}
            >
                <HighlightIcon className="size-3.5" style={{ color: activeColor }} />
            </button>

            <div
                id={popoverId}
                ref={popoverRef}
                popover="auto"
                role="dialog"
                aria-label="Background color"
                className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-3 m-0"
                style={
                    {
                        positionAnchor: anchorName,
                        top: 'anchor(bottom)',
                        left: 'anchor(left)',
                        positionArea: 'block-end span-inline-end',
                        marginTop: '0.25rem'
                    } as React.CSSProperties
                }
            >
                <div role="group" aria-label="Background color" className="grid grid-cols-6 gap-1">
                    {colors.map((color) => (
                        <button
                            key={color.label}
                            type="button"
                            aria-pressed={state.backgroundColor === color.value}
                            className="inline-flex items-center justify-center size-6 rounded border-0 cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700"
                            title={color.label}
                            aria-label={color.label}
                            onClick={() => apply(color.value)}
                        >
                            <span className="size-4 rounded-full" style={{ backgroundColor: color.value || 'var(--p-text-editor-background)' }} />
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
});
