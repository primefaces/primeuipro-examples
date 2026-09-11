import { ChevronDown } from '@primeicons/react/chevron-down';
import { AlignCenter as AlignCenterIcon } from '@primeicons/react/align-center';
import { AlignJustify as AlignJustifyIcon } from '@primeicons/react/align-justify';
import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { AlignRight as AlignRightIcon } from '@primeicons/react/align-right';
import type { IconProps } from '@primeicons/react';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { Select } from '@primereact/ui/select';
import { memo, type FC } from 'react';

type Align = 'left' | 'center' | 'right' | 'justify';

const options: { label: string; value: Align; icon: FC<IconProps> }[] = [
    { label: 'Left', value: 'left', icon: AlignLeftIcon },
    { label: 'Center', value: 'center', icon: AlignCenterIcon },
    { label: 'Right', value: 'right', icon: AlignRightIcon },
    { label: 'Justify', value: 'justify', icon: AlignJustifyIcon }
];

const iconStyle = { width: '0.75rem', height: '0.75rem', color: 'var(--p-text-muted-color)' };

const pt = {
    root: { className: 'text-editor-toolbar-item', style: { width: 'auto' } },
    trigger: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInline: 0, height: '100%', border: 0, background: 'transparent', color: 'inherit' } },
    value: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInlineEnd: 0, color: 'inherit' } },
    indicator: { style: { position: 'static', width: '1rem', color: 'inherit' } },
    option: { style: { fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' } }
};

export const TextAlignUI = memo(function TextAlignUI() {
    const { commands, state } = useTextEditorContext();
    const current = ((state.textAlign as Align | undefined) ?? 'left') as Align;
    const ActiveIcon = (options.find((option) => option.value === current) ?? options[0]).icon;

    return (
        <Select.Root value={current} options={options} optionLabel="label" optionValue="value" size="small" pt={pt} onValueChange={(event: { value: unknown }) => commands.textAlign(event.value as Align)}>
            <Select.Trigger aria-label="Text alignment" title="Text Alignment">
                <Select.Value>
                    <ActiveIcon style={iconStyle} />
                </Select.Value>
                <Select.Indicator>
                    <ChevronDown style={{ width: '0.625rem', height: '0.625rem' }} />
                </Select.Indicator>
            </Select.Trigger>
            <Select.Portal>
                <Select.Positioner>
                    <Select.Popup className="text-editor-toolbar-select-popup">
                        <Select.List>
                            {options.map((option, index) => (
                                <Select.Option key={option.value} index={index}>
                                    <option.icon className="text-editor-toolbar-item-icon" style={{ color: 'var(--p-text-muted-color)' }} />
                                    <span>{option.label}</span>
                                </Select.Option>
                            ))}
                        </Select.List>
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
});
