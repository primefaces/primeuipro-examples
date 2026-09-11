import type { TextEditorColorCommands } from '@primeui/texteditor-core';
import { memo } from 'react';

export interface ColorSubmenuUIProps {
    commands: TextEditorColorCommands;
}

const textColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.8)' }
];

const bgColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.2)' }
];

export const ColorSubmenuUI = memo(function ColorSubmenuUI({ commands }: ColorSubmenuUIProps) {
    return (
        <div role="menu" className="text-editor-menu-content">
            <span className="text-editor-menu-category">Text Color</span>
            {textColors.map((c) => (
                <button key={`fg-${c.label}`} role="menuitem" type="button" className="text-editor-menu-item" onClick={() => commands.foregroundColor(c.value)}>
                    <span className="text-editor-color-swatch-btn" style={{ backgroundColor: c.value || 'var(--p-text-editor-foreground)' }} />
                    <span>{c.label}</span>
                </button>
            ))}
            <span role="separator" className="text-editor-menu-separator" />
            <span className="text-editor-menu-category">Background Color</span>
            {bgColors.map((c) => (
                <button key={`bg-${c.label}`} role="menuitem" type="button" className="text-editor-menu-item" onClick={() => commands.backgroundColor(c.value)}>
                    <span className="text-editor-color-swatch-btn" style={{ backgroundColor: c.value || 'var(--p-text-editor-background)' }} />
                    <span>{c.label}</span>
                </button>
            ))}
        </div>
    );
});
