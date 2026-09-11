import { Highlighter as HighlightIcon } from '@primeicons/react/highlighter';
import { useTextEditorContext } from '@primeui/react-texteditor';
import type { UsePopoverOpenChangeEvent } from '@primereact/types/headless/popover';
import { Popover } from '@primereact/ui/popover';
import { memo, useState } from 'react';

const colors = [
    { label: 'Default', value: '', displayColor: '' },
    { label: 'Light Gray', value: 'rgba(140, 140, 140, 0.8)', displayColor: 'rgb(140, 140, 140)' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)', displayColor: 'rgb(235, 87, 87)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)', displayColor: 'rgb(242, 153, 74)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)', displayColor: 'rgb(242, 201, 76)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)', displayColor: 'rgb(39, 174, 96)' },
    { label: 'Teal', value: 'rgba(56, 178, 172, 0.8)', displayColor: 'rgb(56, 178, 172)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)', displayColor: 'rgb(47, 128, 237)' },
    { label: 'Indigo', value: 'rgba(86, 103, 210, 0.8)', displayColor: 'rgb(86, 103, 210)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)', displayColor: 'rgb(155, 81, 224)' },
    { label: 'Pink', value: 'rgba(213, 63, 140, 0.8)', displayColor: 'rgb(213, 63, 140)' },
    { label: 'Cyan', value: 'rgba(0, 181, 216, 0.8)', displayColor: 'rgb(0, 181, 216)' }
];

const focusFirst = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

export const BackgroundColorUI = memo(function BackgroundColorUI() {
    const { commands, state } = useTextEditorContext();
    const [open, setOpen] = useState(false);

    const apply = (color: string) => {
        commands.backgroundColor(color);
        setOpen(false);
    };

    const activeColor = colors.find((color) => color.value === state.backgroundColor)?.displayColor || 'var(--p-text-muted-color)';

    return (
        <Popover.Root open={open} onOpenChange={(event: UsePopoverOpenChangeEvent) => setOpen(!!event.value)}>
            <Popover.Trigger className="text-editor-toolbar-item text-editor-toolbar-color-btn" aria-haspopup="dialog" aria-label="Background color" title="Background Color">
                <HighlightIcon className="text-editor-toolbar-item-icon" style={{ color: activeColor }} />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner>
                    <Popover.Popup aria-label="Background color">
                        <Popover.Content>
                            <div className="text-editor-toolbar-color-swatch" role="group" aria-label="Background color">
                                {colors.map((color, index) => (
                                    <button
                                        key={color.label}
                                        ref={index === 0 ? focusFirst : undefined}
                                        type="button"
                                        className="text-editor-color-swatch-btn"
                                        aria-label={color.label}
                                        aria-pressed={state.backgroundColor === color.value}
                                        title={color.label}
                                        style={{ backgroundColor: color.value || 'var(--p-text-editor-background)' }}
                                        onClick={() => apply(color.value)}
                                    />
                                ))}
                            </div>
                        </Popover.Content>
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
});
