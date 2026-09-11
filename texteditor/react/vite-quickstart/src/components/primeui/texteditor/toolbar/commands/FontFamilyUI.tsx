import { ChevronDown } from '@primeicons/react/chevron-down';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { Select } from '@primereact/ui/select';
import { memo, useMemo } from 'react';

const baseOptions = [
    { label: 'Arial', value: 'Arial' },
    { label: 'Brush Script MT', value: 'Brush Script' },
    { label: 'Courier New', value: 'Courier New' },
    { label: 'Garamond', value: 'Garamond' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Tahoma', value: 'Tahoma' },
    { label: 'Verdana', value: 'Verdana' },
    { label: 'Times New Roman', value: 'Times New Roman' },
    { label: 'Trebuchet MS', value: 'Trebuchet MS' }
];

const pt = {
    root: { className: 'text-editor-toolbar-item', style: { width: 'auto' } },
    trigger: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInline: 0, height: '100%', border: 0, background: 'transparent', color: 'inherit' } },
    value: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInlineEnd: 0, color: 'inherit' } },
    indicator: { style: { position: 'static', width: '1rem', color: 'inherit' } },
    option: { style: { fontSize: '0.75rem' } }
};

export const FontFamilyUI = memo(function FontFamilyUI() {
    const { commands, state } = useTextEditorContext();
    const current = (state.fontFamily as string | undefined) ?? '';

    const options = useMemo(() => (current && !baseOptions.some((option) => option.value === current) ? [{ label: 'Default', value: current }, ...baseOptions] : baseOptions), [current]);

    return (
        <Select.Root value={current} options={options} optionLabel="label" optionValue="value" size="small" placeholder="Font" pt={pt} onValueChange={(event: { value: unknown }) => commands.fontFamily(event.value as string)}>
            <Select.Trigger aria-label="Font family" title="Font Family">
                <Select.Value placeholder="Font" />
                <Select.Indicator>
                    <ChevronDown style={{ width: '0.625rem', height: '0.625rem' }} />
                </Select.Indicator>
            </Select.Trigger>
            <Select.Portal>
                <Select.Positioner>
                    <Select.Popup className="text-editor-toolbar-select-popup">
                        <Select.List />
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
});
